import { OPTION_LETTERS, type MatchQuestionView, type PlayerAnswer } from '@olympia/shared';
import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import { BellIcon } from '../../components/icons';
import { optionColumns } from './match-format';
import { DOCK_PRIMARY } from './player-dock';
import { Dock } from './player-shell';

/** Điều khiển trả lời của Player dùng chung cho các vòng (PlayerAnswer, PlayerBuzz). */

/** Máy có chuột/bàn phím: đưa con trỏ vào ô nhập ngay (điện thoại thì không tự bật bàn phím). */
function hasFinePointer(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;
}

/**
 * Ô chọn đáp án và nút gửi ở thanh đáy; phím 1–6 chọn, Enter gửi. Sắp hết giờ (`closing`) mà đã chọn
 * phương án nhưng chưa bấm gửi thì gửi hộ (DL-057); chữ đang gõ dở thì không.
 */
export function AnswerForm({
  question,
  closing,
  onSubmit,
  submitText = 'Gửi đáp án',
  fieldLabel = 'Câu trả lời của bạn',
}: {
  question: MatchQuestionView;
  closing: boolean;
  onSubmit: (answer: PlayerAnswer) => Promise<string | null>;
  submitText?: string;
  fieldLabel?: string;
}) {
  const formId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  /** Phương án gửi gần nhất: không gửi hộ lại đúng phương án đó. */
  const sentChoice = useRef<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [text, setText] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isText = question.answerType === 'short_answer';

  const choices =
    question.answerType === 'mcq'
      ? (question.options ?? [])
      : question.answerType === 'true_false'
        ? ['Đúng', 'Sai']
        : [];

  function answerOf(): PlayerAnswer | null {
    if (isText) return text.trim() ? { type: 'short_answer', text: text.trim() } : null;
    if (selected === null) return null;
    return question.answerType === 'mcq'
      ? { type: 'mcq', index: selected }
      : { type: 'true_false', value: selected === 0 };
  }

  async function submit(event?: FormEvent) {
    event?.preventDefault();
    const answer = answerOf();
    if (!answer || pending) return;
    sentChoice.current = selected;
    setPending(true);
    setError(await onSubmit(answer));
    setPending(false);
  }

  useEffect(() => {
    if (hasFinePointer()) inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (isText) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;
      if (event.key === 'Enter') {
        if (event.repeat || selected === null) return;
        // Đang đứng ở nút khác (hoặc phương án chưa chọn) thì Enter bấm chính nút đó.
        if (target instanceof HTMLButtonElement && target.dataset.choice !== String(selected)) {
          return;
        }
        event.preventDefault();
        void submit();
        return;
      }
      const index = Number.parseInt(event.key, 10) - 1;
      if (index >= 0 && index < choices.length) setSelected(index);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (closing && !pending && selected !== null && selected !== sentChoice.current) void submit();
  });

  const label =
    selected === null
      ? ''
      : question.answerType === 'mcq'
        ? ` ${OPTION_LETTERS[selected]}`
        : ` “${choices[selected]}”`;

  return (
    <form
      id={formId}
      noValidate
      onSubmit={(event) => void submit(event)}
      className="flex min-w-0 flex-col gap-2"
    >
      {isText ? (
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-stage-200">{fieldLabel}</span>
          <input
            ref={inputRef}
            value={text}
            maxLength={200}
            onChange={(event) => setText(event.target.value)}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Nhập đáp án…"
            className="h-14 w-full rounded-[14px] border-2 border-stage-200 bg-stage-800 px-4 text-xl font-bold text-white placeholder:font-normal placeholder:text-stage-200/60 focus:border-accent-400"
          />
        </label>
      ) : (
        <fieldset className={`grid gap-2 sm:gap-2.5 lg:gap-3 ${optionColumns(choices)}`}>
          <legend className="sr-only">Chọn đáp án</legend>
          {choices.map((choice, index) => {
            const active = selected === index;
            return (
              <button
                key={choice + String(index)}
                type="button"
                data-choice={index}
                aria-pressed={active}
                onClick={() => setSelected(index)}
                className={`flex min-h-14 touch-manipulation items-center gap-3 rounded-[14px] border-[3px] px-3 py-1.5 text-left max-lg:[@media(max-height:700px)]:min-h-[50px] text-lg leading-snug group-data-[short]/shell:min-h-11 group-data-[short]/shell:py-1 lg:min-h-[76px] lg:px-5 lg:text-[22px] ${
                  active
                    ? 'border-accent-400 bg-stage-selected font-bold'
                    : 'border-stage-700 bg-stage-800 font-semibold hover:border-stage-200'
                }`}
              >
                {question.answerType === 'mcq' && (
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg font-extrabold lg:size-10 ${
                      active ? 'bg-accent-400 text-stage-900' : 'bg-stage-900 text-accent-400'
                    }`}
                  >
                    {OPTION_LETTERS[index]}
                  </span>
                )}
                <span className="min-w-0 flex-1 break-words">{choice}</span>
                {active ? (
                  <span aria-hidden="true" className="text-amber-200">
                    ✓
                  </span>
                ) : (
                  <kbd className="hidden rounded border border-stage-700 px-1.5 text-xs text-stage-200 lg:inline">
                    {index + 1}
                  </kbd>
                )}
              </button>
            );
          })}
        </fieldset>
      )}
      <p role="alert" className="text-sm font-semibold text-orange-300 empty:hidden">
        {error}
      </p>
      <Dock>
        <p className="mr-auto hidden self-center text-[13px] text-stage-200 lg:block">
          {isText
            ? 'Nhấn Enter để gửi.'
            : `Phím tắt: 1–${choices.length} để chọn, Enter để gửi. Hết giờ sẽ tự gửi.`}
        </p>
        <button
          type="submit"
          form={formId}
          disabled={!answerOf() || pending}
          className={DOCK_PRIMARY}
        >
          {pending ? 'Đang gửi…' : `${submitText}${label}`}
        </button>
      </Dock>
    </form>
  );
}

/** Nút bấm chuông (màn PlayerBuzz); phím Space trên máy tính. */
export function BuzzButton({
  onBuzz,
  label = 'BẤM CHUÔNG',
  hint = 'Ai bấm trước được trả lời.',
}: {
  onBuzz: () => Promise<string | null>;
  label?: string;
  hint?: string;
}) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function press() {
    if (pending) return;
    setPending(true);
    setMessage(await onBuzz());
    setPending(false);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code !== 'Space' || event.repeat) return;
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLButtonElement)
        return;
      event.preventDefault();
      void press();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    // Ghim ở đáy vùng cuộn: câu hỏi dài hay có ảnh cũng không đẩy nút chuông ra khỏi màn hình.
    <div className="sticky bottom-0 z-10 flex flex-1 flex-col items-center justify-center gap-3 rounded-2xl bg-stage-900/90 p-2 pt-3 group-data-[short]/shell:sm:max-lg:top-0 group-data-[short]/shell:gap-1.5 group-data-[short]/shell:p-1 lg:flex-row lg:gap-8 lg:bg-stage-800">
      <button
        type="button"
        onClick={() => void press()}
        disabled={pending}
        className="flex size-[min(230px,60vw,28vh)] shrink-0 touch-manipulation flex-col items-center justify-center gap-2 rounded-full border-[10px] border-amber-300 bg-accent-400 text-lg font-extrabold text-stage-900 shadow-[0_0_0_8px_color-mix(in_srgb,var(--color-accent-400)_18%,transparent)] hover:bg-accent-500 active:scale-95 disabled:opacity-80 group-data-[short]/shell:size-[136px] group-data-[short]/shell:border-[6px] group-data-[short]/shell:text-sm"
      >
        <BellIcon size={52} />
        {label}
      </button>
      <div className="flex max-w-[300px] flex-col items-center gap-1.5 text-center lg:items-start lg:text-left">
        <p className="text-sm leading-normal text-stage-200 lg:text-base">
          <span className="hidden lg:inline">
            Nhấn phím cách (<kbd className="rounded border border-stage-700 px-1">Space</kbd>) hoặc
            bấm nút.{' '}
          </span>
          {hint}
        </p>
        <p role="alert" className="text-base font-semibold text-orange-300 empty:hidden">
          {message}
        </p>
      </div>
    </div>
  );
}
