import {
  type AnswerType,
  type Difficulty,
  type MediaView,
  type QuestionInput,
  questionInputSchema,
  type QuestionView,
  type RoundKey,
} from '@olympia/shared';
import { type FieldErrors, zodFieldErrors } from '../../lib/form-errors';

/** Nội dung đang gõ của form câu hỏi (mọi ô là chuỗi). */
export interface QuestionDraft {
  answerType: AnswerType;
  content: string;
  options: string[];
  /** `null`: chưa chọn. Không chọn sẵn đáp án để người soạn khỏi quên đổi (DL-059). */
  correctIndex: number | null;
  tfCorrect: boolean | null;
  shortAnswer: string;
  accepted: string[];
  ignoreDiacritics: boolean;
  explanation: string;
  media: MediaView | null;
  subject: string;
  topic: string;
  grade: string;
  difficulty: Difficulty | '';
  points: string;
  time: string;
  rounds: RoundKey[];
  tags: string;
}

export const EMPTY_DRAFT: QuestionDraft = {
  answerType: 'mcq',
  content: '',
  options: ['', '', '', ''],
  correctIndex: null,
  tfCorrect: null,
  shortAnswer: '',
  accepted: [],
  ignoreDiacritics: false,
  explanation: '',
  media: null,
  subject: '',
  topic: '',
  grade: '',
  difficulty: '',
  points: '',
  time: '',
  rounds: [],
  tags: '',
};

export function draftOf(q: QuestionView): QuestionDraft {
  const base: QuestionDraft = {
    ...EMPTY_DRAFT,
    answerType: q.answer.type,
    content: q.content,
    explanation: q.explanation ?? '',
    media: q.media,
    subject: q.subject ?? '',
    topic: q.topic ?? '',
    grade: q.grade ? String(q.grade) : '',
    difficulty: q.difficulty ?? '',
    points: q.defaultPoints !== null ? String(q.defaultPoints) : '',
    time: q.defaultTimeSeconds !== null ? String(q.defaultTimeSeconds) : '',
    rounds: q.rounds,
    tags: q.tags.join(', '),
  };
  if (q.answer.type === 'mcq')
    return { ...base, options: q.answer.options, correctIndex: q.answer.correctIndex };
  if (q.answer.type === 'true_false') return { ...base, tfCorrect: q.answer.correct };
  return {
    ...base,
    shortAnswer: q.answer.answer,
    accepted: q.answer.acceptedAnswers,
    ignoreDiacritics: q.answer.ignoreDiacritics,
  };
}

/** Bản nháp cho câu kế tiếp: giữ dạng câu và phân loại, xóa nội dung và đáp án. */
export function nextDraft(draft: QuestionDraft): QuestionDraft {
  const { answerType, ignoreDiacritics, subject, topic, grade, difficulty, points, time, tags } =
    draft;
  return {
    ...EMPTY_DRAFT,
    ...{ answerType, ignoreDiacritics, subject, topic, grade, difficulty, points, time, tags },
    rounds: draft.rounds,
  };
}

const numberOrNull = (value: string) => (value.trim() === '' ? null : Number(value));

/** Các phương án đã nhập; ô trống ở cuối được bỏ nên câu 2–3 phương án không phải xóa ô thừa. */
function filledOptions(options: string[]): string[] {
  return options.slice(0, options.findLastIndex((option) => option.trim()) + 1);
}

function answerOf(draft: QuestionDraft): { answer: QuestionInput['answer'] } | { error: string } {
  switch (draft.answerType) {
    case 'mcq': {
      const options = filledOptions(draft.options);
      if (options.length < 2) return { error: 'Nhập ít nhất 2 phương án.' };
      if (draft.correctIndex === null || draft.correctIndex >= options.length)
        return { error: 'Bấm vào chữ cái của phương án đúng.' };
      return { answer: { type: 'mcq', options, correctIndex: draft.correctIndex } };
    }
    case 'true_false':
      if (draft.tfCorrect === null) return { error: 'Chọn Đúng hoặc Sai.' };
      return { answer: { type: 'true_false', correct: draft.tfCorrect } };
    case 'short_answer':
      return {
        answer: {
          type: 'short_answer',
          answer: draft.shortAnswer,
          acceptedAnswers: draft.accepted.filter((a) => a.trim().length > 0),
          ignoreDiacritics: draft.ignoreDiacritics,
        },
      };
  }
}

export function validateDraft(
  draft: QuestionDraft,
): { data: QuestionInput; errors?: undefined } | { data?: undefined; errors: FieldErrors } {
  const result = answerOf(draft);
  const parsed = questionInputSchema.safeParse({
    content: draft.content,
    // Lỗi đáp án đã có lời nhắc riêng; dùng tạm một đáp án hợp lệ để vẫn kiểm tra các ô còn lại.
    answer: 'answer' in result ? result.answer : { type: 'true_false', correct: true },
    explanation: draft.explanation,
    mediaId: draft.media?.id ?? null,
    subject: draft.subject,
    topic: draft.topic,
    grade: numberOrNull(draft.grade),
    difficulty: draft.difficulty || null,
    rounds: draft.rounds,
    defaultPoints: numberOrNull(draft.points),
    defaultTimeSeconds: numberOrNull(draft.time),
    tags: draft.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean),
  });
  const errors: FieldErrors = parsed.success ? {} : zodFieldErrors(parsed.error);
  if ('error' in result) errors.answer = result.error;
  return parsed.success && !('error' in result) ? { data: parsed.data } : { errors };
}
