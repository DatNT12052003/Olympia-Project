import type {
  importQuestionsRequestSchema,
  ImportQuestionsResponse,
  QuestionAnswer,
  RoundKey,
} from '@olympia/shared';
import { type DataSource, In, IsNull } from 'typeorm';
import type { z } from 'zod';
import type { LimiterFactory } from '../../infrastructure/rate-limit/rate-limiter';
import type { UserPrincipal } from '../../shared/auth/principal';
import { TooManyRequestsError } from '../../shared/errors/app-error';
import type { QuestionSetsService } from './question-sets.service';
import { QuestionSetEntity } from './question-set.entity';
import { QuestionEntity } from './question.entity';
import { questionFields } from './questions.service';

export interface QuestionImportServiceDeps {
  dataSource: DataSource;
  questionSets: QuestionSetsService;
  limiters: LimiterFactory;
  now?: () => Date;
}

/** Khóa nhận ra hai câu giống hệt nhau (cùng nội dung và đáp án); không phụ thuộc thứ tự khóa jsonb. */
function sameQuestionKey(content: string, answer: QuestionAnswer): string {
  switch (answer.type) {
    case 'mcq':
      return JSON.stringify([content, 'mcq', answer.options, answer.correctIndex]);
    case 'true_false':
      return JSON.stringify([content, 'true_false', answer.correct]);
    case 'short_answer':
      return JSON.stringify([
        content,
        'short_answer',
        answer.answer,
        answer.acceptedAnswers,
        answer.ignoreDiacritics,
      ]);
  }
}

/** Nhập nhiều câu hỏi đã tách từ file vào ngân hàng và bộ đề của Host (5.3, DL-058). */
export function createQuestionImportService({
  dataSource,
  questionSets,
  limiters,
  now = () => new Date(),
}: QuestionImportServiceDeps) {
  const limiter = limiters({ keyPrefix: 'question-import', points: 30, durationSeconds: 3600 });

  return {
    /**
     * Lưu tất cả hoặc không lưu câu nào. Câu trùng hẳn câu đang có (không kèm media) được dùng lại
     * nên nhập lại cùng một file không tạo bản sao. Trong bộ đề, câu xếp vào vòng đầu tiên ghi
     * trong file và giữ nguyên thứ tự dòng (vòng Vượt chướng ngại vật cần thứ tự này).
     */
    async importQuestions(
      actor: UserPrincipal,
      input: z.output<typeof importQuestionsRequestSchema>,
    ): Promise<ImportQuestionsResponse> {
      const blocked = await limiter.consume(actor.userId);
      if (blocked !== null) throw new TooManyRequestsError(blocked);
      const startedAt = now().getTime();

      return dataSource.transaction(async (manager) => {
        const { target } = input;
        const set =
          target.kind === 'set'
            ? await questionSets.lockOwn(manager, actor, target.setId)
            : target.kind === 'new_set'
              ? await manager.save(
                  manager.create(QuestionSetEntity, {
                    ownerUserId: actor.userId,
                    name: target.name,
                    description: null,
                    subject: null,
                    grade: null,
                  }),
                )
              : null;

        const existing = await manager.find(QuestionEntity, {
          where: {
            ownerUserId: actor.userId,
            deletedAt: IsNull(),
            mediaId: IsNull(),
            content: In([...new Set(input.questions.map((q) => q.content))]),
          },
        });
        const idByKey = new Map(existing.map((q) => [sameQuestionKey(q.content, q.answer), q.id]));

        const byRound = new Map<RoundKey | null, string[]>();
        let created = 0;
        for (const [index, question] of input.questions.entries()) {
          const key = sameQuestionKey(question.content, question.answer);
          let id = idByKey.get(key);
          if (!id) {
            const saved = await manager.save(
              manager.create(QuestionEntity, {
                ownerUserId: actor.userId,
                ...questionFields(question),
                // Danh sách xếp câu mới nhất trước: lùi 1 ms mỗi dòng để giữ thứ tự trong file.
                createdAt: new Date(startedAt - index),
              }),
            );
            id = saved.id;
            idByKey.set(key, id);
            created += 1;
          }
          const round = question.rounds[0] ?? null;
          byRound.set(round, [...(byRound.get(round) ?? []), id]);
        }

        let added = 0;
        if (set) {
          for (const [round, ids] of byRound) {
            added += await questionSets.appendWithin(manager, actor, set, ids, round);
          }
        }
        return {
          created,
          reused: input.questions.length - created,
          added,
          setId: set?.id ?? null,
        };
      });
    },
  };
}

export type QuestionImportService = ReturnType<typeof createQuestionImportService>;
