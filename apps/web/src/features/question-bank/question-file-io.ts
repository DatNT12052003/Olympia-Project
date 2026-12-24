import type { Cell, Row } from 'write-excel-file/browser';
import {
  type CellValue,
  EXAMPLE_ROWS,
  FILE_COLUMNS,
  type ParsedFile,
  parseCsv,
  parseQuestionRows,
  QuestionFileError,
} from './question-file';

/** Đọc/ghi tệp Excel, CSV ở trình duyệt; thư viện Excel chỉ tải khi cần. */

const MAX_FILE_BYTES = 5 * 1024 * 1024;

async function readRows(file: File): Promise<CellValue[][]> {
  const name = file.name.toLowerCase();
  if (file.size > MAX_FILE_BYTES) throw new QuestionFileError('File lớn hơn 5 MB.');
  if (name.endsWith('.csv') || name.endsWith('.txt')) {
    try {
      return parseCsv(new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer()));
    } catch {
      throw new QuestionFileError(
        'File CSV không phải mã UTF-8 nên chữ tiếng Việt sẽ bị sai. Trong Excel, hãy lưu dạng “Excel Workbook (.xlsx)” hoặc “CSV UTF-8”.',
      );
    }
  }
  if (name.endsWith('.xls')) {
    throw new QuestionFileError(
      'File .xls là định dạng Excel cũ. Hãy mở bằng Excel và lưu lại thành .xlsx.',
    );
  }
  if (!name.endsWith('.xlsx')) {
    throw new QuestionFileError('Chỉ nhận file Excel (.xlsx) hoặc CSV.');
  }
  try {
    const { readSheet } = await import('read-excel-file/browser');
    return await readSheet(file);
  } catch {
    throw new QuestionFileError(
      'Không đọc được file Excel này. File có thể bị hỏng hoặc đang đặt mật khẩu.',
    );
  }
}

export async function readQuestionFile(file: File): Promise<ParsedFile> {
  return parseQuestionRows(await readRows(file));
}

/** Số dòng trống đặt sẵn định dạng Văn bản để Excel không đổi "2/9" thành ngày tháng. */
const TEXT_ROWS = 200;

/** File mẫu: trang nhập câu hỏi và trang hướng dẫn từng cột. */
export async function createTemplateFile(): Promise<Blob> {
  const { default: writeExcelFile } = await import('write-excel-file/browser');
  const bold = (value: string): Cell => ({
    value,
    type: String,
    fontWeight: 'bold',
    backgroundColor: '#EEF2FF',
  });
  const text = (value: string | undefined): Cell => ({
    ...(value ? { value } : {}),
    type: String,
    format: '@',
    wrap: true,
  });
  const questions: Row[] = [
    FILE_COLUMNS.map((column) => bold(column.title)),
    ...EXAMPLE_ROWS.map((row) => FILE_COLUMNS.map((column) => text(row[column.key]))),
    ...Array.from({ length: TEXT_ROWS }, () => FILE_COLUMNS.map(() => text(undefined))),
  ];
  const guide: Row[] = [
    [bold('Cột'), bold('Cách điền')],
    ...FILE_COLUMNS.map((column): Row => [text(column.title), text(column.hint)]),
    [text('Dòng ví dụ'), text('Các dòng bắt đầu bằng “Ví dụ:” được tự bỏ qua khi nhập.')],
  ];
  const width = (key: string) => (key === 'content' ? 50 : key.startsWith('option') ? 18 : 20);
  return writeExcelFile([
    {
      sheet: 'Câu hỏi',
      data: questions,
      columns: FILE_COLUMNS.map((column) => ({ width: width(column.key) })),
      stickyRowsCount: 1,
    },
    { sheet: 'Hướng dẫn', data: guide, columns: [{ width: 26 }, { width: 100 }] },
  ]).toBlob();
}

export async function downloadTemplate(): Promise<void> {
  const url = URL.createObjectURL(await createTemplateFile());
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mau-cau-hoi-olympia.xlsx';
  link.click();
  // Thu hồi sau khi trình duyệt đã bắt đầu tải.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
