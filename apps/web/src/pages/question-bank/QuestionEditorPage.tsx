import type { QuestionView } from '@olympia/shared';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Alert } from '../../components/Alert';
import { Button } from '../../components/Button';
import { Card, Spinner, Wordmark } from '../../components/Card';
import { ChevronLeftIcon } from '../../components/icons';
import { useQuestion, useSaveQuestion } from '../../features/question-bank/qb-api';
import { OPTION_KEYS } from '../../features/question-bank/qb-format';
import {
  draftOf,
  EMPTY_DRAFT,
  type QuestionDraft,
  validateDraft,
} from '../../features/question-bank/question-draft';
import { QuestionFields } from '../../features/question-bank/QuestionFields';
import { errorMessage } from '../../lib/api-client';
import { apiFieldErrors, type FieldErrors } from '../../lib/form-errors';

const BANK_PATH = '/ngan-hang?tab=cau-hoi';

function Preview({ draft }: { draft: QuestionDraft }) {
  return (
    <section
      aria-label="Xem trước trên màn hình người chơi"
      className="flex flex-col gap-3 rounded-2xl bg-stage-900 p-5 text-white"
    >
      <span className="text-xs font-semibold uppercase tracking-wider text-stage-200">
        Xem trước
      </span>
      {draft.media?.kind === 'image' && (
        <img src={draft.media.url} alt="" className="max-h-40 rounded-lg object-contain" />
      )}
      <p className="whitespace-pre-line text-base font-semibold leading-snug">
        {draft.content || 'Nội dung câu hỏi sẽ hiện ở đây.'}
      </p>
      {draft.answerType === 'mcq' && (
        <div className="grid grid-cols-2 gap-2 text-sm">
          {draft.options.map((option, index) => (
            <span key={index} className="rounded-lg bg-stage-800 px-3 py-2.5">
              <b className="text-accent-400">{OPTION_KEYS[index]}</b> {option}
            </span>
          ))}
        </div>
      )}
      {draft.answerType === 'true_false' && (
        <div className="grid grid-cols-2 gap-2 text-sm">
          <span className="rounded-lg bg-stage-800 px-3 py-2.5 text-center">Đúng</span>
          <span className="rounded-lg bg-stage-800 px-3 py-2.5 text-center">Sai</span>
        </div>
      )}
      {draft.answerType === 'short_answer' && (
        <span className="rounded-lg border border-stage-700 bg-stage-800 px-3 py-2.5 text-sm text-stage-200">
          Ô nhập câu trả lời
        </span>
      )}
    </section>
  );
}

function QuestionForm({ question }: { question?: QuestionView }) {
  const navigate = useNavigate();
  const save = useSaveQuestion(question?.id);
  const [draft, setDraft] = useState<QuestionDraft>(question ? draftOf(question) : EMPTY_DRAFT);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  function submit() {
    const result = validateDraft(draft);
    setErrors(result.errors ?? {});
    setFormError(result.errors ? 'Vui lòng kiểm tra lại các ô được đánh dấu.' : null);
    if (!result.data) return;
    save.mutate(result.data, {
      onSuccess: () => void navigate(BANK_PATH),
      onError: (error) => {
        setErrors(apiFieldErrors(error));
        setFormError(errorMessage(error));
      },
    });
  }

  return (
    <>
      <header className="bg-stage-900 text-white">
        <div className="mx-auto flex min-h-16 max-w-[1240px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
          <Link to="/" className="hover:no-underline" aria-label="Olympia Online – trang chủ">
            <Wordmark className="text-xl" />
          </Link>
          <Link
            to={BANK_PATH}
            className="inline-flex items-center gap-1.5 text-sm text-stage-200 no-underline hover:text-white"
          >
            <ChevronLeftIcon size={16} />
            Ngân hàng câu hỏi
          </Link>
          <div className="ml-auto flex gap-2.5">
            <Link
              to={BANK_PATH}
              className="inline-flex h-10 items-center rounded-lg border border-stage-700 px-4 text-sm font-semibold text-white no-underline hover:bg-white/5 hover:text-white hover:no-underline"
            >
              Hủy
            </Link>
            <Button
              variant="stage"
              className="h-10"
              loading={save.isPending}
              loadingText="Đang lưu…"
              onClick={submit}
            >
              Lưu câu hỏi
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-4 pb-12 pt-7 sm:px-6">
        <h1 className="mb-5 text-[26px] font-bold">{question ? 'Sửa câu hỏi' : 'Thêm câu hỏi'}</h1>
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
          className="flex flex-wrap items-start gap-6"
        >
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
            {formError && <Alert tone="error">{formError}</Alert>}
            <Card>
              <QuestionFields
                draft={draft}
                errors={errors}
                onChange={(patch) => setDraft((current) => ({ ...current, ...patch }))}
                showRounds
              />
            </Card>
          </div>
          <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
            <Preview draft={draft} />
          </aside>
        </form>
      </main>
    </>
  );
}

/** Thêm (`/ngan-hang/cau-hoi/moi`) hoặc sửa câu hỏi (màn QuestionEditor). */
export function QuestionEditorPage() {
  const { questionId } = useParams();
  const question = useQuestion(questionId);

  return (
    <div className="min-h-dvh bg-canvas text-slate-900">
      {questionId && question.isPending && <Spinner />}
      {questionId && question.isError && (
        <div className="mx-auto max-w-xl p-6">
          <Alert tone="error">{errorMessage(question.error)}</Alert>
        </div>
      )}
      {(!questionId || question.data) && (
        <QuestionForm key={questionId ?? 'new'} question={question.data} />
      )}
    </div>
  );
}
