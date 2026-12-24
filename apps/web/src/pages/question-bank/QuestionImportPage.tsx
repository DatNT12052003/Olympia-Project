import {
  type ImportQuestionsRequest,
  type ImportQuestionsResponse,
  MAX_IMPORT_QUESTIONS,
} from '@olympia/shared';
import { type DragEvent, type FormEvent, useId, useState } from 'react';
import { Link } from 'react-router';
import { Alert } from '../../components/Alert';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { ChevronLeftIcon, UploadIcon } from '../../components/icons';
import { SelectField, TextField } from '../../components/TextField';
import { useImportQuestions, useQuestionSets } from '../../features/question-bank/qb-api';
import {
  ANSWER_TYPE_LABELS,
  answerSummary,
  ROUND_LABELS,
} from '../../features/question-bank/qb-format';
import {
  type ParsedFile,
  type ParsedQuestion,
  QuestionFileError,
  type RowProblem,
} from '../../features/question-bank/question-file';
import { downloadTemplate, readQuestionFile } from '../../features/question-bank/question-file-io';
import { errorMessage } from '../../lib/api-client';

type TargetKind = ImportQuestionsRequest['target']['kind'];

/** Tên bộ đề gợi ý từ tên file: "de-cuoi_tuan.xlsx" → "de cuoi tuan". */
function setNameOf(fileName: string): string {
  const name = fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .slice(0, 100);
  return name.length >= 3 ? name : 'Bộ đề mới';
}

function ProblemList({ problems, hasValid }: { problems: RowProblem[]; hasValid: boolean }) {
  return (
    <Alert
      tone="warning"
      title={`${problems.length} dòng có lỗi${hasValid ? ' và sẽ không được nhập' : ''}`}
    >
      <p>Sửa trong file rồi chọn lại{hasValid && ', hoặc nhập trước các câu đã đúng'}.</p>
      <ul className="mt-2 flex max-h-72 flex-col gap-2 overflow-y-auto">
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

function PreviewTable({ questions }: { questions: ParsedQuestion[] }) {
  return (
    <div className="max-h-[480px] overflow-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <caption className="sr-only">Câu hỏi sẽ được nhập</caption>
        <thead className="sticky top-0">
          <tr className="bg-slate-50 text-left text-slate-600">
            {['Dòng', 'Nội dung', 'Loại', 'Đáp án đúng', 'Môn · Lớp', 'Vòng'].map((title) => (
              <th key={title} scope="col" className="px-3 py-3 font-semibold first:pl-4">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {questions.map(({ row, question }) => (
            <tr key={row} className="border-t border-slate-100 align-top">
              <td className="py-3 pl-4 pr-3 tabular-nums text-slate-600">{row}</td>
              <td className="max-w-[420px] px-3 py-3 font-medium leading-snug">
                {question.content}
              </td>
              <td className="whitespace-nowrap px-3 py-3">
                {ANSWER_TYPE_LABELS[question.answer.type]}
              </td>
              <td className="max-w-[220px] px-3 py-3">{answerSummary(question.answer)}</td>
              <td className="whitespace-nowrap px-3 py-3">
                {[question.subject, question.grade].filter(Boolean).join(' · ') || '–'}
              </td>
              <td className="px-3 py-3 text-slate-700">
                {question.rounds.map((round) => ROUND_LABELS[round]).join(', ') || '–'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ImportForm({
  questions,
  fileName,
  onDone,
}: {
  questions: ParsedQuestion[];
  fileName: string;
  onDone: (result: ImportQuestionsResponse) => void;
}) {
  const sets = useQuestionSets();
  const importQuestions = useImportQuestions();
  const [kind, setKind] = useState<TargetKind>('new_set');
  const [name, setName] = useState(() => setNameOf(fileName));
  const [setId, setSetId] = useState('');
  const chosenSet = setId || (sets.data?.[0]?.id ?? '');
  const hasSets = Boolean(sets.data?.length);
  const nameError =
    kind === 'new_set' && name.trim().length < 3 ? 'Tên bộ đề tối thiểu 3 ký tự.' : undefined;

  function submit(event: FormEvent) {
    event.preventDefault();
    if (nameError || (kind === 'set' && !chosenSet)) return;
    importQuestions.mutate(
      {
        questions: questions.map(({ question }) => question),
        target:
          kind === 'new_set'
            ? { kind, name }
            : kind === 'set'
              ? { kind, setId: chosenSet }
              : { kind },
      },
      { onSuccess: onDone },
    );
  }

  return (
    <Card>
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">Lưu vào đâu?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Nơi lưu"
            value={kind}
            onChange={(e) => setKind(e.target.value as TargetKind)}
          >
            <option value="new_set">Ngân hàng và bộ đề mới</option>
            {hasSets && <option value="set">Ngân hàng và bộ đề có sẵn</option>}
            <option value="bank">Chỉ ngân hàng câu hỏi</option>
          </SelectField>
          {kind === 'new_set' && (
            <TextField
              label="Tên bộ đề"
              value={name}
              maxLength={100}
              error={nameError}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          {kind === 'set' && (
            <SelectField label="Bộ đề" value={chosenSet} onChange={(e) => setSetId(e.target.value)}>
              {sets.data?.map((set) => (
                <option key={set.id} value={set.id}>
                  {set.name} ({set.questionCount} câu)
                </option>
              ))}
            </SelectField>
          )}
        </div>
        <p className="text-sm text-slate-600">
          {kind !== 'bank' && 'Mỗi câu được xếp vào vòng ghi đầu tiên ở cột “Vòng thi”. '}
          Câu giống hệt câu đã có sẽ dùng lại câu cũ, không tạo bản sao.
        </p>
        {importQuestions.isError && (
          <Alert tone="error">{errorMessage(importQuestions.error)}</Alert>
        )}
        <Button
          type="submit"
          className="self-start"
          loading={importQuestions.isPending}
          loadingText="Đang nhập…"
        >
          Nhập {questions.length} câu hỏi
        </Button>
      </form>
    </Card>
  );
}

const linkButton =
  'inline-flex h-11 items-center rounded-lg bg-brand-600 px-5 text-[15px] font-semibold text-white no-underline hover:bg-brand-700 hover:text-white hover:no-underline';

/** Nhập câu hỏi từ Excel/CSV (5.3, DL-058): chọn file → xem trước, báo lỗi theo dòng → lưu. */
export function QuestionImportPage() {
  const inputId = useId();
  const [file, setFile] = useState<{ name: string; parsed: ParsedFile; readAt: number } | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<'reading' | 'template' | null>(null);
  const [dragging, setDragging] = useState(false);
  const [result, setResult] = useState<ImportQuestionsResponse | null>(null);

  async function run(step: 'reading' | 'template', action: () => Promise<void>) {
    setBusy(step);
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(
        err instanceof QuestionFileError ? err.message : 'Không xử lý được file. Vui lòng thử lại.',
      );
    } finally {
      setBusy(null);
    }
  }

  function read(chosen: File | undefined) {
    if (!chosen) return;
    setFile(null);
    void run('reading', async () => {
      const parsed = await readQuestionFile(chosen);
      setFile({ name: chosen.name, parsed, readAt: Date.now() });
    });
  }

  function drop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    read(event.dataTransfer.files[0]);
  }

  if (result) {
    return (
      <div className="flex max-w-2xl flex-col gap-5">
        <h1 className="text-[28px] font-bold leading-tight">Đã nhập xong</h1>
        <Alert tone="success" title={`Đã thêm ${result.created} câu hỏi mới vào ngân hàng.`}>
          {result.reused > 0 && <p>{result.reused} câu trùng với câu đã có nên dùng lại câu cũ.</p>}
          {result.setId && <p>{result.added} câu đã được thêm vào bộ đề.</p>}
        </Alert>
        <div className="flex flex-wrap gap-3">
          <Link
            to={result.setId ? `/ngan-hang/bo-de/${result.setId}` : '/ngan-hang?tab=cau-hoi'}
            className={linkButton}
          >
            {result.setId ? 'Mở bộ đề' : 'Về ngân hàng câu hỏi'}
          </Link>
          <Button
            variant="secondary"
            onClick={() => {
              setResult(null);
              setFile(null);
            }}
          >
            Nhập file khác
          </Button>
        </div>
      </div>
    );
  }

  const questions = file?.parsed.questions ?? [];
  const problems = file?.parsed.problems ?? [];
  const tooMany = questions.length > MAX_IMPORT_QUESTIONS;

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-2">
        <Link
          to="/ngan-hang"
          className="inline-flex min-h-11 items-center gap-1 self-start text-sm font-semibold"
        >
          <ChevronLeftIcon /> Ngân hàng câu hỏi
        </Link>
        <h1 className="text-[28px] font-bold leading-tight">Nhập câu hỏi từ file</h1>
      </header>

      <Card className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-xl text-sm text-slate-600">
            Tải file mẫu, điền mỗi câu một dòng rồi chọn lại file ở dưới. Trang “Hướng dẫn” trong
            file giải thích từng cột.
          </p>
          <Button
            variant="secondary"
            loading={busy === 'template'}
            loadingText="Đang tạo file…"
            onClick={() => void run('template', downloadTemplate)}
          >
            Tải file mẫu (.xlsx)
          </Button>
        </div>
        <label
          htmlFor={inputId}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={drop}
          className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed px-4 py-8 text-center focus-within:border-brand-600 hover:border-brand-600 ${
            dragging ? 'border-brand-600 bg-brand-50' : 'border-slate-300'
          }`}
        >
          <UploadIcon size={28} className="text-brand-600" />
          <span className="font-semibold">
            {file ? 'Chọn file khác' : 'Chọn file hoặc kéo thả vào đây'}
          </span>
          <span className="text-sm text-slate-600">
            Excel (.xlsx) hoặc CSV, tối đa {MAX_IMPORT_QUESTIONS} câu mỗi lần
          </span>
          <input
            id={inputId}
            type="file"
            aria-label="Chọn file câu hỏi"
            accept=".xlsx,.csv,.xls,.txt"
            className="sr-only"
            onChange={(event) => {
              read(event.target.files?.[0]);
              // Chọn lại đúng file vừa sửa vẫn phải đọc lại.
              event.target.value = '';
            }}
          />
        </label>
        {busy === 'reading' && (
          <p role="status" className="text-sm text-slate-600">
            Đang đọc file…
          </p>
        )}
        {error && <Alert tone="error">{error}</Alert>}
      </Card>

      {file && (
        <section aria-labelledby="xem-truoc" className="flex flex-col gap-4">
          <h2 id="xem-truoc" className="text-lg font-bold">
            {file.name}: {questions.length} câu hợp lệ
          </h2>
          {file.parsed.examples > 0 && (
            <p className="text-sm text-slate-600">
              Đã bỏ qua {file.parsed.examples} dòng ví dụ của file mẫu.
            </p>
          )}
          {problems.length > 0 && (
            <ProblemList problems={problems} hasValid={questions.length > 0} />
          )}
          {questions.length === 0 && problems.length === 0 && (
            <Alert tone="warning">File chưa có câu hỏi nào.</Alert>
          )}
          {tooMany && (
            <Alert tone="error">
              File có {questions.length} câu, mỗi lần nhập tối đa {MAX_IMPORT_QUESTIONS} câu. Hãy
              chia thành nhiều file.
            </Alert>
          )}
          {questions.length > 0 && <PreviewTable questions={questions} />}
          {questions.length > 0 && !tooMany && (
            <ImportForm
              key={file.readAt}
              questions={questions}
              fileName={file.name}
              onDone={setResult}
            />
          )}
        </section>
      )}
    </div>
  );
}
