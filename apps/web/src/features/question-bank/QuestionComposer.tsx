import type { AnswerType, QuestionInput } from '@olympia/shared';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Alert } from '../../components/Alert';
import { Button } from '../../components/Button';
import { errorMessage } from '../../lib/api-client';
import { apiFieldErrors, type FieldErrors } from '../../lib/form-errors';
import { nextDraft, type QuestionDraft, validateDraft } from './question-draft';
import { QuestionFields } from './QuestionFields';

/** Form soạn hoặc sửa một câu ngay trong bộ đề (DL-059). */
export function QuestionComposer({
  title,
  initial,
  fixedType,
  pointsFirst = false,
  disabled = false,
  canContinue = false,
  onSave,
  onClose,
}: {
  title: string;
  initial: QuestionDraft;
  fixedType?: AnswerType | undefined;
  pointsFirst?: boolean;
  /** Bộ đề đang lưu thay đổi khác. */
  disabled?: boolean;
  /** Cho phép lưu rồi soạn tiếp câu mới. */
  canContinue?: boolean;
  onSave: (input: QuestionInput) => Promise<void>;
  onClose: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [draft, setDraft] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState<'continue' | 'close' | null>(null);
  const [savedCount, setSavedCount] = useState(0);

  // Mở form hoặc vừa lưu xong một câu: đặt con trỏ vào ô câu hỏi để gõ ngay.
  useEffect(() => {
    formRef.current?.querySelector('textarea')?.focus();
  }, [savedCount]);

  async function save(then: 'continue' | 'close') {
    const result = validateDraft(draft);
    setErrors(result.errors ?? {});
    setFormError(null);
    if (!result.data) return;
    setSaving(then);
    try {
      await onSave(result.data);
      if (then === 'close') {
        onClose();
        return;
      }
      setDraft(nextDraft(draft));
      setSavedCount((count) => count + 1);
    } catch (error) {
      setErrors(apiFieldErrors(error));
      setFormError(errorMessage(error));
    } finally {
      setSaving(null);
    }
  }

  return (
    <form
      ref={formRef}
      noValidate
      aria-label={title}
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        if (!saving && !disabled) void save(canContinue ? 'continue' : 'close');
      }}
      className="flex flex-col gap-4 rounded-xl border-2 border-brand-600 bg-white p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-bold">{title}</h3>
        <p role="status" className="text-sm font-semibold text-green-800">
          {savedCount > 0 && `✓ Đã lưu ${savedCount} câu. Soạn câu tiếp theo.`}
        </p>
      </div>
      {formError && <Alert tone="error">{formError}</Alert>}
      <QuestionFields
        draft={draft}
        errors={errors}
        onChange={(patch) => setDraft((current) => ({ ...current, ...patch }))}
        fixedType={fixedType}
        pointsFirst={pointsFirst}
      />
      <div className="flex flex-wrap justify-end gap-3">
        <Button variant="ghost" disabled={saving !== null} onClick={onClose}>
          {savedCount > 0 ? 'Xong' : 'Hủy'}
        </Button>
        {canContinue && (
          <Button
            variant="secondary"
            loading={saving === 'close'}
            loadingText="Đang lưu…"
            disabled={disabled || saving !== null}
            onClick={() => void save('close')}
          >
            Lưu
          </Button>
        )}
        <Button
          type="submit"
          loading={saving === (canContinue ? 'continue' : 'close')}
          loadingText="Đang lưu…"
          disabled={disabled || saving !== null}
        >
          {canContinue ? 'Lưu và thêm câu tiếp' : 'Lưu'}
        </Button>
      </div>
    </form>
  );
}
