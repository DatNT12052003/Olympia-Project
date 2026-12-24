import {
  type AnswerType,
  answerTypeSchema,
  type Difficulty,
  difficultySchema,
  matchShortAnswer,
  MAX_ACCEPTED_ANSWERS,
  MAX_GRADE,
  MCQ_MAX_OPTIONS,
  MCQ_MIN_OPTIONS,
  MIN_GRADE,
  ROUND_KEYS,
} from '@olympia/shared';
import { type KeyboardEvent, useId, useState } from 'react';
import { ChevronDownIcon, CloseIcon, PlusIcon } from '../../components/icons';
import { SelectField, TextField } from '../../components/TextField';
import type { FieldErrors } from '../../lib/form-errors';
import { MediaPicker } from './MediaPicker';
import { useQuestionFacets } from './qb-api';
import { ANSWER_TYPE_LABELS, DIFFICULTY_LABELS, OPTION_KEYS, ROUND_LABELS } from './qb-format';
import type { QuestionDraft } from './question-draft';

type Patch = (patch: Partial<QuestionDraft>) => void;

function ShortAnswerTester({ draft }: { draft: QuestionDraft }) {
  const [attempt, setAttempt] = useState('');
  const id = useId();
  if (!draft.shortAnswer.trim()) return null;
  const matched = matchShortAnswer(attempt, {
    answer: draft.shortAnswer,
    acceptedAnswers: draft.accepted,
    ignoreDiacritics: draft.ignoreDiacritics,
  });
  return (
    <div className="flex flex-col gap-1.5 rounded-xl bg-slate-50 p-3">
      <label htmlFor={id} className="text-[13px] font-semibold text-slate-700">
        Thử câu trả lời của người chơi
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <input
          id={id}
          value={attempt}
          onChange={(e) => setAttempt(e.target.value)}
          className="h-10 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm"
        />
        {attempt.trim() && (
          <span
            aria-live="polite"
            className={`text-sm font-semibold ${matched ? 'text-green-700' : 'text-orange-800'}`}
          >
            {matched ? '✓ Khớp đáp án' : 'Không khớp – chờ Host xác nhận'}
          </span>
        )}
      </div>
    </div>
  );
}

function ErrorText({ id, children }: { id?: string | undefined; children: string | undefined }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="text-[13px] text-orange-800">
      {children}
    </p>
  );
}

function OptionsEditor({ draft, onChange }: { draft: QuestionDraft; onChange: Patch }) {
  const name = useId();
  const { options, correctIndex } = draft;

  /** Enter sang ô phương án kế tiếp thay vì gửi form khi câu chưa nhập xong. */
  function onKeyDown(event: KeyboardEvent<HTMLInputElement>, index: number) {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
    const next = event.currentTarget
      .closest('fieldset')
      ?.querySelectorAll<HTMLInputElement>('input:not([type="radio"])')[index + 1];
    if (!next) return;
    event.preventDefault();
    next.focus();
  }

  function remove(index: number) {
    onChange({
      options: options.filter((_, i) => i !== index),
      correctIndex:
        correctIndex === null || correctIndex === index
          ? null
          : correctIndex > index
            ? correctIndex - 1
            : correctIndex,
    });
  }

  return (
    <>
      <fieldset className="grid gap-2.5 sm:grid-cols-2">
        <legend className="mb-2 text-sm font-semibold">
          Phương án{' '}
          <span className="font-normal text-slate-600">– bấm chữ cái của phương án đúng</span>
        </legend>
        {options.map((option, index) => {
          const correct = index === correctIndex;
          const key = OPTION_KEYS[index] ?? String(index + 1);
          return (
            <div
              key={index}
              className={`flex min-w-0 items-center gap-1.5 rounded-xl border-2 p-1.5 ${
                correct ? 'border-green-700 bg-green-50' : 'border-slate-200'
              }`}
            >
              <label className="flex min-h-11 cursor-pointer items-center gap-2 px-1.5">
                <input
                  type="radio"
                  name={name}
                  checked={correct}
                  onChange={() => onChange({ correctIndex: index })}
                  aria-label={`Phương án ${key} là đáp án đúng`}
                  className="size-5 accent-green-700"
                />
                <span className="w-4 font-extrabold">{key}</span>
              </label>
              <input
                aria-label={`Phương án ${key}`}
                value={option}
                maxLength={300}
                onKeyDown={(e) => onKeyDown(e, index)}
                onChange={(e) =>
                  onChange({ options: options.map((o, i) => (i === index ? e.target.value : o)) })
                }
                className="h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-base sm:text-[15px]"
              />
              {options.length > MCQ_MIN_OPTIONS && (
                <button
                  type="button"
                  aria-label={`Xóa phương án ${key}`}
                  onClick={() => remove(index)}
                  className="flex h-11 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <CloseIcon size={16} />
                </button>
              )}
            </div>
          );
        })}
      </fieldset>
      {options.length < MCQ_MAX_OPTIONS && (
        <AddButton onClick={() => onChange({ options: [...options, ''] })}>
          Thêm phương án
        </AddButton>
      )}
    </>
  );
}

function AddButton({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-11 items-center gap-1.5 self-start text-sm font-semibold text-brand-600"
    >
      <PlusIcon size={16} />
      {children}
    </button>
  );
}

function TrueFalseEditor({ draft, onChange }: { draft: QuestionDraft; onChange: Patch }) {
  const name = useId();
  return (
    <fieldset className="grid grid-cols-2 gap-3">
      <legend className="mb-2 text-sm font-semibold">Câu này đúng hay sai?</legend>
      {[true, false].map((value) => (
        <label
          key={String(value)}
          className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 px-4 ${
            draft.tfCorrect === value ? 'border-green-700 bg-green-50' : 'border-slate-200'
          }`}
        >
          <input
            type="radio"
            name={name}
            checked={draft.tfCorrect === value}
            onChange={() => onChange({ tfCorrect: value })}
            className="size-5 accent-green-700"
          />
          <span className="font-semibold">{value ? 'Đúng' : 'Sai'}</span>
        </label>
      ))}
    </fieldset>
  );
}

function ShortAnswerEditor({
  draft,
  onChange,
  error,
}: {
  draft: QuestionDraft;
  onChange: Patch;
  error: string | undefined;
}) {
  const { accepted } = draft;
  return (
    <div className="flex flex-col gap-3">
      <TextField
        label="Đáp án"
        value={draft.shortAnswer}
        maxLength={200}
        onChange={(e) => onChange({ shortAnswer: e.target.value })}
        error={error}
      />
      {accepted.map((value, index) => (
        <div key={index} className="flex gap-2">
          <input
            aria-label={`Đáp án khác ${index + 1}`}
            value={value}
            maxLength={200}
            onChange={(e) =>
              onChange({ accepted: accepted.map((a, i) => (i === index ? e.target.value : a)) })
            }
            className="h-11 min-w-0 flex-1 rounded-lg border border-slate-300 px-3 text-base sm:text-[15px]"
          />
          <button
            type="button"
            aria-label={`Xóa đáp án khác ${index + 1}`}
            onClick={() => onChange({ accepted: accepted.filter((_, i) => i !== index) })}
            className="flex size-11 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <CloseIcon />
          </button>
        </div>
      ))}
      <label className="flex min-h-8 items-center gap-2.5 text-sm">
        <input
          type="checkbox"
          checked={draft.ignoreDiacritics}
          onChange={(e) => onChange({ ignoreDiacritics: e.target.checked })}
          className="size-[18px] accent-brand-600"
        />
        Gõ không dấu vẫn đúng (ví dụ “ha noi” = “Hà Nội”)
      </label>
      {accepted.length < MAX_ACCEPTED_ANSWERS && (
        <AddButton onClick={() => onChange({ accepted: [...accepted, ''] })}>
          Thêm cách trả lời khác cũng đúng
        </AddButton>
      )}
      <ShortAnswerTester draft={draft} />
    </div>
  );
}

const MAIN_FIELDS = new Set(['content', 'answer']);

/**
 * Các ô của một câu hỏi: câu hỏi và đáp án luôn hiện, phần không bắt buộc gập lại (DL-059).
 * Dùng chung cho trang soạn câu hỏi và form soạn ngay trong bộ đề.
 */
export function QuestionFields({
  draft,
  errors,
  onChange,
  fixedType,
  pointsFirst = false,
  showRounds = false,
}: {
  draft: QuestionDraft;
  errors: FieldErrors;
  onChange: Patch;
  /** Vòng chỉ nhận một dạng câu: ẩn phần chọn dạng. */
  fixedType?: AnswerType | undefined;
  /** Vòng Về đích chọn câu theo mức điểm: đưa ô điểm ra ngoài phần gập. */
  pointsFirst?: boolean;
  /** Hiện "Vòng phù hợp" khi câu không được soạn trong một vòng cụ thể. */
  showRounds?: boolean;
}) {
  const facets = useQuestionFacets();
  const id = useId();
  const [open, setOpen] = useState(
    Boolean(draft.media || draft.explanation || draft.time || (draft.points && !pointsFirst)),
  );
  const extraError = Object.keys(errors).some(
    (key) => !MAIN_FIELDS.has(key) && !(pointsFirst && key === 'defaultPoints'),
  );

  const points = (
    <TextField
      compactLabel
      label="Điểm"
      type="number"
      inputMode="numeric"
      min={0}
      hint={pointsFirst ? 'Ví dụ 20 hoặc 30. Để trống thì dùng cho mọi mức điểm.' : undefined}
      value={draft.points}
      onChange={(e) => onChange({ points: e.target.value })}
      error={errors.defaultPoints}
    />
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-content`} className="text-sm font-semibold">
          Câu hỏi
        </label>
        <textarea
          id={`${id}-content`}
          rows={2}
          maxLength={2000}
          value={draft.content}
          onChange={(e) => onChange({ content: e.target.value })}
          aria-invalid={errors.content ? true : undefined}
          aria-describedby={errors.content ? `${id}-content-error` : undefined}
          className={`resize-y rounded-lg px-3.5 py-3 text-base ${
            errors.content ? 'border-2 border-orange-700' : 'border border-slate-300'
          }`}
        />
        <ErrorText id={`${id}-content-error`}>{errors.content}</ErrorText>
      </div>

      {!fixedType && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Người chơi trả lời bằng cách</legend>
          <div className="flex flex-wrap gap-2">
            {answerTypeSchema.options.map((type) => (
              <label
                key={type}
                className={`inline-flex h-11 cursor-pointer items-center rounded-full px-4 text-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-600 ${
                  draft.answerType === type
                    ? 'bg-brand-600 font-semibold text-white'
                    : 'border border-slate-300 font-medium'
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-type`}
                  className="sr-only"
                  checked={draft.answerType === type}
                  onChange={() => onChange({ answerType: type })}
                />
                {ANSWER_TYPE_LABELS[type]}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {draft.answerType === 'mcq' && <OptionsEditor draft={draft} onChange={onChange} />}
      {draft.answerType === 'true_false' && <TrueFalseEditor draft={draft} onChange={onChange} />}
      {draft.answerType === 'short_answer' ? (
        <ShortAnswerEditor draft={draft} onChange={onChange} error={errors.answer} />
      ) : (
        <ErrorText>{errors.answer}</ErrorText>
      )}

      {pointsFirst && <div className="max-w-xs">{points}</div>}

      <details
        open={open || extraError}
        onToggle={(e) => setOpen(e.currentTarget.open)}
        className="group rounded-xl border border-slate-200 px-4"
      >
        <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-brand-600">
          Thêm ảnh, giải thích, độ khó, thời gian… (không bắt buộc)
          <ChevronDownIcon size={18} className="shrink-0 group-open:rotate-180" />
        </summary>
        <div className="flex flex-col gap-4 pb-4 pt-2">
          <MediaPicker media={draft.media} onChange={(media) => onChange({ media })} />
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-explain`} className="text-[13px] font-semibold text-slate-700">
              Giải thích (hiện sau khi công bố đáp án)
            </label>
            <textarea
              id={`${id}-explain`}
              rows={2}
              maxLength={2000}
              value={draft.explanation}
              onChange={(e) => onChange({ explanation: e.target.value })}
              className="resize-y rounded-lg border border-slate-300 px-3.5 py-2.5 text-base sm:text-[15px]"
            />
            <ErrorText>{errors.explanation}</ErrorText>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <TextField
              compactLabel
              label="Môn"
              list={`${id}-subjects`}
              maxLength={50}
              value={draft.subject}
              onChange={(e) => onChange({ subject: e.target.value })}
              error={errors.subject}
            />
            <datalist id={`${id}-subjects`}>
              {facets.data?.subjects.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
            <TextField
              compactLabel
              label="Chủ đề"
              maxLength={100}
              value={draft.topic}
              onChange={(e) => onChange({ topic: e.target.value })}
              error={errors.topic}
            />
            <SelectField
              compactLabel
              label="Lớp"
              value={draft.grade}
              onChange={(e) => onChange({ grade: e.target.value })}
            >
              <option value="">–</option>
              {Array.from({ length: MAX_GRADE - MIN_GRADE + 1 }, (_, i) => i + MIN_GRADE).map(
                (g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ),
              )}
            </SelectField>
            <SelectField
              compactLabel
              label="Độ khó"
              value={draft.difficulty}
              onChange={(e) => onChange({ difficulty: e.target.value as Difficulty | '' })}
            >
              <option value="">–</option>
              {difficultySchema.options.map((d) => (
                <option key={d} value={d}>
                  {DIFFICULTY_LABELS[d]}
                </option>
              ))}
            </SelectField>
            <TextField
              compactLabel
              label="Thời gian (giây)"
              type="number"
              inputMode="numeric"
              min={1}
              value={draft.time}
              onChange={(e) => onChange({ time: e.target.value })}
              error={errors.defaultTimeSeconds}
            />
            {!pointsFirst && points}
          </div>
          {showRounds && (
            <fieldset>
              <legend className="mb-2 text-[13px] font-semibold text-slate-700">
                Vòng phù hợp
              </legend>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {ROUND_KEYS.map((round) => (
                  <label key={round} className="flex min-h-8 items-center gap-2">
                    <input
                      type="checkbox"
                      checked={draft.rounds.includes(round)}
                      onChange={(e) =>
                        onChange({
                          rounds: e.target.checked
                            ? [...draft.rounds, round]
                            : draft.rounds.filter((r) => r !== round),
                        })
                      }
                      className="size-[18px] accent-brand-600"
                    />
                    {ROUND_LABELS[round]}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <TextField
            compactLabel
            label="Thẻ"
            hint="Phân tách bằng dấu phẩy, tối đa 10 thẻ."
            value={draft.tags}
            onChange={(e) => onChange({ tags: e.target.value })}
            error={errors.tags}
          />
        </div>
      </details>
    </div>
  );
}
