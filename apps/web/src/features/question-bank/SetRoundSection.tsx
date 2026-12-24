import {
  type QuestionInput,
  type QuestionSetDetail,
  ROUND_KEYS,
  type RoundKey,
} from '@olympia/shared';
import { useState } from 'react';
import { Badge } from '../../components/Card';
import { Button } from '../../components/Button';
import { ChevronDownIcon, ChevronUpIcon, PlusIcon } from '../../components/icons';
import { useSaveQuestion } from './qb-api';
import { ROUND_LABELS } from './qb-format';
import { draftOf, EMPTY_DRAFT } from './question-draft';
import { QuestionComposer } from './QuestionComposer';
import { QuestionSummary } from './QuestionSummary';

type Item = QuestionSetDetail['items'][number];

const ROUND_HINTS: Record<RoundKey | 'none', string> = {
  warmup: 'Câu ngắn, trả lời nhanh để mở đầu trận.',
  obstacle:
    'Chỉ dùng câu trả lời ngắn. Câu 1 là từ khóa (ảnh của câu là ảnh nền), tiếp theo là các hàng ngang, cuối cùng là ô trung tâm.',
  acceleration: 'Cả nhóm cùng trả lời một lúc.',
  finish: 'Đặt điểm cho từng câu (ví dụ 20, 30) để người chơi chọn mức.',
  none: 'Các câu này chưa được dùng trong trận. Chọn vòng cho từng câu ở ô bên cạnh.',
};

function EditItem({ item, onClose }: { item: Item; onClose: () => void }) {
  const save = useSaveQuestion(item.question.id);
  return (
    <QuestionComposer
      title="Sửa câu hỏi"
      initial={draftOf(item.question)}
      pointsFirst={item.round === 'finish'}
      onSave={async (input) => {
        await save.mutateAsync(input);
      }}
      onClose={onClose}
    />
  );
}

/** Một vòng của bộ đề: danh sách câu, soạn câu mới tại chỗ, lấy câu có sẵn, dán nhiều câu (DL-059). */
export function SetRoundSection({
  set,
  round,
  busy,
  onReplaceItems,
  onCreate,
  onPick,
  onPaste,
}: {
  set: QuestionSetDetail;
  round: RoundKey | null;
  busy: boolean;
  onReplaceItems: (items: Item[]) => void;
  onCreate: (input: QuestionInput, round: RoundKey | null) => Promise<void>;
  onPick: () => void;
  onPaste: () => void;
}) {
  const [composing, setComposing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const label = round ? ROUND_LABELS[round] : 'Chưa xếp vòng';
  const headingId = `group-${round ?? 'none'}`;
  const entries = set.items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.round === round);

  /** Đổi chỗ với câu liền trước/sau trong cùng vòng; vị trí các vòng khác giữ nguyên. */
  function move(position: number, delta: -1 | 1) {
    const from = entries[position]?.index;
    const to = entries[position + delta]?.index;
    if (from === undefined || to === undefined) return;
    const items = [...set.items];
    [items[from], items[to]] = [items[to]!, items[from]!];
    onReplaceItems(items);
  }

  function setRound(index: number, next: RoundKey | null) {
    // Chuyển vòng thì đứng cuối vòng mới, như khi thêm câu.
    const items = set.items.filter((_, i) => i !== index);
    onReplaceItems([...items, { ...set.items[index]!, round: next }]);
  }

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
    >
      <div>
        <h2 id={headingId} className="text-lg font-bold">
          {label} <span className="font-medium text-slate-500">· {entries.length} câu</span>
        </h2>
        <p className="mt-0.5 text-sm text-slate-600">{ROUND_HINTS[round ?? 'none']}</p>
      </div>

      {entries.map(({ item, index }, position) => {
        const { question } = item;
        const number = position + 1;
        if (editingId === question.id) {
          return <EditItem key={question.id} item={item} onClose={() => setEditingId(null)} />;
        }
        return (
          <QuestionSummary
            key={question.id}
            question={question}
            index={number}
            badge={
              round === 'obstacle' && question.answer.type !== 'short_answer' ? (
                <Badge tone="orange">Phải là câu trả lời ngắn</Badge>
              ) : round === 'obstacle' && position === 0 ? (
                <Badge tone="brand">Từ khóa</Badge>
              ) : undefined
            }
            actions={
              <>
                <Button
                  size="sm"
                  variant="secondary"
                  aria-label={`Sửa câu ${number} ${label}`}
                  onClick={() => setEditingId(question.id)}
                >
                  Sửa
                </Button>
                <select
                  aria-label={`Vòng của câu ${number} ${label}`}
                  value={round ?? ''}
                  disabled={busy}
                  onChange={(e) => setRound(index, (e.target.value || null) as RoundKey | null)}
                  className="h-9 rounded-lg border border-slate-300 bg-white px-2 text-[13px]"
                >
                  {!round && <option value="">Chọn vòng…</option>}
                  {ROUND_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {ROUND_LABELS[key]}
                    </option>
                  ))}
                </select>
                <Button
                  size="sm"
                  variant="ghost"
                  className="disabled:bg-transparent! disabled:text-slate-300!"
                  disabled={busy || position === 0}
                  aria-label={`Đưa câu ${number} ${label} lên`}
                  onClick={() => move(position, -1)}
                >
                  <ChevronUpIcon size={18} />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="disabled:bg-transparent! disabled:text-slate-300!"
                  disabled={busy || position === entries.length - 1}
                  aria-label={`Đưa câu ${number} ${label} xuống`}
                  onClick={() => move(position, 1)}
                >
                  <ChevronDownIcon size={18} />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={busy}
                  aria-label={`Bỏ câu ${number} ${label} khỏi bộ đề`}
                  onClick={() => onReplaceItems(set.items.filter((_, i) => i !== index))}
                >
                  Bỏ
                </Button>
              </>
            }
          />
        );
      })}

      {round &&
        (composing ? (
          <QuestionComposer
            title={`Câu mới · ${label}`}
            initial={{
              ...EMPTY_DRAFT,
              answerType: round === 'obstacle' ? 'short_answer' : 'mcq',
              subject: set.subject ?? '',
              grade: set.grade ? String(set.grade) : '',
            }}
            fixedType={round === 'obstacle' ? 'short_answer' : undefined}
            pointsFirst={round === 'finish'}
            disabled={busy}
            canContinue
            onSave={(input) => onCreate(input, round)}
            onClose={() => setComposing(false)}
          />
        ) : (
          <div role="group" aria-label={`Thêm câu vào ${label}`} className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => setComposing(true)}>
              <PlusIcon size={16} />
              Soạn câu mới
            </Button>
            <Button variant="secondary" onClick={onPick}>
              Lấy câu có sẵn
            </Button>
            <Button variant="secondary" onClick={onPaste}>
              Dán nhiều câu
            </Button>
          </div>
        ))}
    </section>
  );
}
