import { MAX_IMPORT_QUESTIONS, type RoundKey } from '@olympia/shared';
import { useId, useMemo, useState } from 'react';
import { Alert } from '../../components/Alert';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { errorMessage } from '../../lib/api-client';
import { useImportQuestions } from './qb-api';
import { answerSummary, OPTION_KEYS } from './qb-format';
import { parseQuestionText, type TextProblem, type TextQuestion } from './question-text';

const EXAMPLE = `Câu 1: Thủ đô của Việt Nam là gì?
A. Huế
*B. Hà Nội
C. Đà Nẵng

Câu 2: Trái Đất quay quanh Mặt Trời.
Đáp án: Đúng

Câu 3: Thủ đô nước Pháp?
Đáp án: Paris; Pa-ri`;

function Preview({ questions }: { questions: TextQuestion[] }) {
  return (
    <ol className="flex flex-col gap-2">
      {questions.map(({ row, question: { content, answer } }) => (
        <li key={row} className="rounded-xl border border-slate-200 p-3 text-sm">
          <p className="whitespace-pre-line font-medium">{content}</p>
          {answer.type === 'mcq' ? (
            <ul className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
              {answer.options.map((option, index) => {
                const correct = index === answer.correctIndex;
                return (
                  <li
                    key={index}
                    className={correct ? 'font-semibold text-green-800' : 'text-slate-600'}
                  >
                    {correct && '✓ '}
                    {OPTION_KEYS[index]}. {option}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-1.5 font-semibold text-green-800">✓ {answerSummary(answer)}</p>
          )}
        </li>
      ))}
    </ol>
  );
}

function Problems({ problems }: { problems: TextProblem[] }) {
  return (
    <Alert tone="warning" title={`${problems.length} câu cần sửa`}>
      <ul className="flex flex-col gap-2">
        {problems.map((problem) => (
          <li key={problem.row}>
            <p className="font-semibold">
              Dòng {problem.row}
              {problem.content && (
                <span className="font-normal"> – {problem.content.slice(0, 80)}</span>
              )}
            </p>
            {problem.errors.map((error) => (
              <p key={error}>{error}</p>
            ))}
          </li>
        ))}
      </ul>
    </Alert>
  );
}

/** Dán nhiều câu từ Word, Zalo… vào một vòng của bộ đề (DL-059): xem trước rồi mới lưu. */
export function PasteQuestionsDialog({
  setId,
  round,
  roundLabel,
  onClose,
  onDone,
}: {
  setId: string;
  round: RoundKey | null;
  roundLabel: string;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const inputId = useId();
  const importQuestions = useImportQuestions();
  const [text, setText] = useState('');
  const [partial, setPartial] = useState<string | null>(null);
  const parsed = useMemo(() => {
    const result = parseQuestionText(text);
    if (round !== 'obstacle') return result;
    // Vòng này chỉ nhận câu trả lời ngắn; kịch bản dùng câu khác sẽ không hợp lệ.
    const wrong = result.questions.filter((q) => q.question.answer.type !== 'short_answer');
    const problems: TextProblem[] = wrong.map(({ row, question, source }) => ({
      row,
      content: question.content,
      errors: ['Vòng này chỉ dùng câu trả lời ngắn: bỏ các phương án, ghi “Đáp án: …”.'],
      source,
    }));
    return {
      questions: result.questions.filter((q) => !wrong.includes(q)),
      problems: [...result.problems, ...problems].sort((a, b) => a.row - b.row),
    };
  }, [text, round]);
  const { questions, problems } = parsed;
  const tooMany = questions.length > MAX_IMPORT_QUESTIONS;

  function submit() {
    importQuestions.mutate(
      {
        questions: questions.map(({ question }) => ({ ...question, rounds: round ? [round] : [] })),
        target: { kind: 'set', setId },
      },
      {
        onSuccess: ({ added }) => {
          const duplicates = questions.length - added;
          const message = `Đã thêm ${added} câu vào ${roundLabel}.${
            duplicates > 0 ? ` ${duplicates} câu đã có trong bộ đề nên bỏ qua.` : ''
          }`;
          if (problems.length === 0) {
            onDone(message);
            return;
          }
          // Giữ lại đúng những câu lỗi để sửa tiếp, không phải dán lại từ đầu.
          setText(problems.map((problem) => problem.source).join('\n\n'));
          setPartial(`${message} Còn ${problems.length} câu cần sửa ở dưới.`);
        },
      },
    );
  }

  return (
    <Modal
      size="lg"
      title={`Dán nhiều câu vào ${roundLabel}`}
      description="Chép từ Word, Zalo… rồi dán vào ô dưới. Đặt dấu * trước phương án đúng, hoặc thêm dòng “Đáp án: …”."
      onClose={onClose}
    >
      <div className="flex flex-col gap-4">
        {partial && <Alert tone="success">{partial}</Alert>}
        {importQuestions.isError && (
          <Alert tone="error">{errorMessage(importQuestions.error)}</Alert>
        )}
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={inputId} className="text-sm font-semibold">
              Các câu hỏi
            </label>
            {!text && (
              <button
                type="button"
                onClick={() => setText(EXAMPLE)}
                className="min-h-8 text-sm font-semibold text-brand-600"
              >
                Điền thử ví dụ
              </button>
            )}
          </div>
          <textarea
            id={inputId}
            rows={10}
            value={text}
            placeholder={EXAMPLE}
            onChange={(e) => setText(e.target.value)}
            className="resize-y rounded-lg border border-slate-300 px-3.5 py-3 text-base leading-relaxed placeholder:text-slate-400 sm:text-[15px]"
          />
        </div>
        {problems.length > 0 && <Problems problems={problems} />}
        {tooMany && (
          <Alert tone="error">
            Mỗi lần dán tối đa {MAX_IMPORT_QUESTIONS} câu. Hãy chia nhỏ ra.
          </Alert>
        )}
        {questions.length > 0 && (
          <section aria-label="Xem trước" className="flex flex-col gap-2">
            <h3 className="text-sm font-bold">Xem trước: {questions.length} câu dùng được</h3>
            <Preview questions={questions} />
          </section>
        )}
        <div className="sticky -bottom-5 -mx-5 -mb-5 flex justify-end gap-3 border-t border-slate-200 bg-white px-5 py-3 sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:px-6">
          <Button variant="secondary" onClick={onClose}>
            {partial ? 'Đóng' : 'Hủy'}
          </Button>
          <Button
            disabled={questions.length === 0 || tooMany}
            loading={importQuestions.isPending}
            loadingText="Đang lưu…"
            onClick={submit}
          >
            {questions.length > 0 ? `Thêm ${questions.length} câu` : 'Thêm câu'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
