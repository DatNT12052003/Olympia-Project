import type { QuestionSetDetail, RoundKey } from '@olympia/shared';
import { useState } from 'react';
import { Alert } from '../../components/Alert';
import { Button } from '../../components/Button';
import { Spinner } from '../../components/Card';
import { Modal } from '../../components/Modal';
import { TextField } from '../../components/TextField';
import { errorMessage } from '../../lib/api-client';
import { useDebounced } from '../../lib/use-debounced';
import { useQuestions } from './qb-api';
import { ANSWER_TYPE_LABELS, answerSummary } from './qb-format';

const PAGE_SIZE = 20;

/** Lấy câu có sẵn trong kho vào một vòng mà không rời trang bộ đề (DL-059). */
export function PickQuestionsDialog({
  set,
  round,
  roundLabel,
  onClose,
  onAdd,
}: {
  set: QuestionSetDetail;
  round: RoundKey | null;
  roundLabel: string;
  onClose: () => void;
  onAdd: (questionIds: string[]) => Promise<void>;
}) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const q = useDebounced(search.trim());
  const questions = useQuestions({
    q,
    page,
    pageSize: PAGE_SIZE,
    // Vòng Vượt chướng ngại vật chỉ dùng câu trả lời ngắn.
    ...(round === 'obstacle' ? { answerType: 'short_answer' as const } : {}),
  });
  const items = questions.data?.items ?? [];
  const pages = Math.ceil((questions.data?.total ?? 0) / PAGE_SIZE);
  const present = new Set(set.items.map((item) => item.question.id));

  async function submit() {
    setSaving(true);
    setError(null);
    try {
      await onAdd(selected);
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  return (
    <Modal
      size="lg"
      title={`Lấy câu có sẵn vào ${roundLabel}`}
      description={
        round === 'obstacle'
          ? 'Vòng này chỉ dùng câu trả lời ngắn.'
          : 'Chọn trong kho câu hỏi của bạn.'
      }
      onClose={onClose}
    >
      <div className="flex flex-col gap-4">
        {error && <Alert tone="error">{error}</Alert>}
        <TextField
          label="Tìm câu hỏi"
          type="search"
          placeholder="Nội dung, đáp án hoặc thẻ"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        {questions.isPending && <Spinner label="Đang tải câu hỏi…" />}
        {questions.isError && <Alert tone="error">{errorMessage(questions.error)}</Alert>}
        {questions.isSuccess && items.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
            {q ? 'Không có câu nào khớp.' : 'Kho chưa có câu phù hợp. Hãy soạn câu mới.'}
          </p>
        )}
        {items.length > 0 && (
          <ul className="flex flex-col gap-2">
            {items.map((question) => {
              const inSet = present.has(question.id);
              const checked = selected.includes(question.id);
              return (
                <li key={question.id}>
                  <label
                    className={`flex items-start gap-3 rounded-xl border p-3 ${
                      checked ? 'border-brand-600 bg-brand-50' : 'border-slate-200'
                    } ${inSet ? 'opacity-60' : 'cursor-pointer'}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={inSet}
                      onChange={() =>
                        setSelected((ids) =>
                          checked ? ids.filter((id) => id !== question.id) : [...ids, question.id],
                        )
                      }
                      className="mt-0.5 size-5 shrink-0 accent-brand-600"
                    />
                    <span className="flex min-w-0 flex-col gap-0.5 text-sm">
                      <span className="break-words font-medium">{question.content}</span>
                      <span className="text-[13px] text-slate-600">
                        {ANSWER_TYPE_LABELS[question.answer.type]} ·{' '}
                        {answerSummary(question.answer)}
                        {inSet && ' · Đã có trong bộ đề'}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
        {pages > 1 && (
          <div className="flex items-center justify-between gap-3 text-sm text-slate-600">
            <Button
              variant="secondary"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Trang trước
            </Button>
            <span>
              Trang {page}/{pages}
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={page >= pages}
              onClick={() => setPage((p) => p + 1)}
            >
              Trang sau
            </Button>
          </div>
        )}
        <div className="sticky -bottom-5 -mx-5 -mb-5 flex justify-end gap-3 border-t border-slate-200 bg-white px-5 py-3 sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:px-6">
          <Button variant="secondary" onClick={onClose}>
            Hủy
          </Button>
          <Button
            disabled={selected.length === 0}
            loading={saving}
            loadingText="Đang thêm…"
            onClick={() => void submit()}
          >
            {selected.length > 0 ? `Thêm ${selected.length} câu` : 'Thêm câu'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
