import {
  type Difficulty,
  MAX_GRADE,
  MIN_GRADE,
  type QuestionAnswer,
  questionInputSchema,
  removeVietnameseDiacritics,
  type RoundKey,
} from '@olympia/shared';
import type { z } from 'zod';
import { DIFFICULTY_LABELS, OPTION_KEYS, ROUND_LABELS } from './qb-format';

/** Tách câu hỏi từ bảng Excel/CSV (DL-058). Không đụng tới tệp hay mạng để dễ kiểm thử. */

export type CellValue = string | number | boolean | Date | null | undefined;

export type FileQuestion = z.output<typeof questionInputSchema>;

export interface ParsedQuestion {
  /** Số dòng trong file (dòng đầu tiên là 1) để người dùng tìm lại. */
  row: number;
  question: FileQuestion;
}

export interface RowProblem {
  row: number;
  content: string;
  errors: string[];
}

export interface ParsedFile {
  questions: ParsedQuestion[];
  problems: RowProblem[];
  /** Số dòng ví dụ của file mẫu đã bỏ qua. */
  examples: number;
}

/** File không đọc được như một bảng câu hỏi; `message` hiển thị cho người dùng. */
export class QuestionFileError extends Error {}

type ColumnKey =
  | 'content'
  | 'type'
  | `option${0 | 1 | 2 | 3 | 4 | 5}`
  | 'answer'
  | 'accepted'
  | 'ignoreDiacritics'
  | 'explanation'
  | 'subject'
  | 'topic'
  | 'grade'
  | 'difficulty'
  | 'rounds'
  | 'points'
  | 'time'
  | 'tags';

interface FileColumn {
  key: ColumnKey;
  /** Tiêu đề cột trong file mẫu. */
  title: string;
  /** Tên khác được chấp nhận, đã chuẩn hóa bằng `simplify`. */
  aliases: string[];
  hint: string;
}

const optionColumn = (index: 0 | 1 | 2 | 3 | 4 | 5): FileColumn => {
  const letter = OPTION_KEYS[index];
  const key = letter.toLowerCase();
  return {
    key: `option${index}`,
    title: `Phương án ${letter}`,
    aliases: [key, `dap an ${key}`, `lua chon ${key}`],
    hint:
      index < 2
        ? `Phương án ${letter} của câu trắc nghiệm. Câu đúng/sai và trả lời ngắn để trống.`
        : `Phương án ${letter}, nếu có.`,
  };
};

export const FILE_COLUMNS: readonly FileColumn[] = [
  {
    key: 'content',
    title: 'Câu hỏi',
    aliases: ['noi dung', 'noi dung cau hoi'],
    hint: 'Bắt buộc. Nội dung câu hỏi, tối đa 2000 ký tự.',
  },
  {
    key: 'type',
    title: 'Loại',
    aliases: ['loai cau hoi', 'dang', 'dang cau hoi'],
    hint: 'Trắc nghiệm, Đúng/Sai hoặc Trả lời ngắn. Để trống thì tự nhận: có phương án là trắc nghiệm; đáp án là Đúng hoặc Sai thì là đúng/sai; còn lại là trả lời ngắn.',
  },
  optionColumn(0),
  optionColumn(1),
  optionColumn(2),
  optionColumn(3),
  optionColumn(4),
  optionColumn(5),
  {
    key: 'answer',
    title: 'Đáp án đúng',
    aliases: ['dap an', 'tra loi'],
    hint: 'Bắt buộc. Trắc nghiệm: chữ A–F (hoặc chép đúng nội dung phương án). Đúng/sai: Đúng hoặc Sai. Trả lời ngắn: đáp án.',
  },
  {
    key: 'accepted',
    title: 'Đáp án khác chấp nhận',
    aliases: ['dap an chap nhan', 'dap an khac', 'cac dap an chap nhan'],
    hint: 'Chỉ cho trả lời ngắn. Nhiều đáp án cách nhau bằng dấu chấm phẩy (;).',
  },
  {
    key: 'ignoreDiacritics',
    title: 'Không cần dấu',
    aliases: ['bo dau', 'khong phan biet dau'],
    hint: 'Chỉ cho trả lời ngắn. Ghi Có để chấp nhận câu trả lời gõ không dấu.',
  },
  {
    key: 'explanation',
    title: 'Giải thích',
    aliases: ['loi giai'],
    hint: 'Hiện sau khi công bố đáp án.',
  },
  { key: 'subject', title: 'Môn', aliases: ['mon hoc'], hint: 'Ví dụ: Toán, Lịch sử.' },
  { key: 'topic', title: 'Chủ đề', aliases: [], hint: 'Ví dụ: Phân số.' },
  {
    key: 'grade',
    title: 'Lớp',
    aliases: ['khoi', 'khoi lop'],
    hint: `Số từ ${MIN_GRADE} đến ${MAX_GRADE}.`,
  },
  { key: 'difficulty', title: 'Độ khó', aliases: ['muc do'], hint: 'Dễ, Trung bình hoặc Khó.' },
  {
    key: 'rounds',
    title: 'Vòng thi',
    aliases: ['vong', 'vong phu hop'],
    hint: 'Khởi động, Vượt chướng ngại vật, Tăng tốc, Về đích. Nhiều vòng cách nhau bằng dấu phẩy; khi thêm vào bộ đề, câu được xếp vào vòng ghi đầu tiên.',
  },
  { key: 'points', title: 'Điểm', aliases: ['diem mac dinh'], hint: 'Số từ 0 đến 1000.' },
  {
    key: 'time',
    title: 'Thời gian (giây)',
    aliases: ['thoi gian', 'thoi gian tra loi'],
    hint: 'Số giây từ 1 đến 600.',
  },
  { key: 'tags', title: 'Thẻ', aliases: ['tag', 'tags', 'nhan'], hint: 'Cách nhau bằng dấu phẩy.' },
];

const EXAMPLE_PREFIX = 'Ví dụ:';

/** Dòng ví dụ của file mẫu (theo tiêu đề cột); khi nhập sẽ bị bỏ qua. */
export const EXAMPLE_ROWS: readonly Partial<Record<ColumnKey, string>>[] = [
  {
    content: `${EXAMPLE_PREFIX} Hành tinh nào lớn nhất trong Hệ Mặt Trời?`,
    type: 'Trắc nghiệm',
    option0: 'Sao Thủy',
    option1: 'Sao Mộc',
    option2: 'Sao Hỏa',
    option3: 'Trái Đất',
    answer: 'B',
    explanation: 'Sao Mộc có khối lượng gấp hơn 300 lần Trái Đất.',
    subject: 'Khoa học',
    grade: '5',
    difficulty: 'Dễ',
    rounds: 'Khởi động, Tăng tốc',
  },
  {
    content: `${EXAMPLE_PREFIX} Trái Đất quay quanh Mặt Trời.`,
    type: 'Đúng/Sai',
    answer: 'Đúng',
    subject: 'Khoa học',
    grade: '4',
    difficulty: 'Dễ',
    rounds: 'Khởi động',
  },
  {
    content: `${EXAMPLE_PREFIX} Thủ đô của Việt Nam là thành phố nào?`,
    type: 'Trả lời ngắn',
    answer: 'Hà Nội',
    accepted: 'Thủ đô Hà Nội; TP Hà Nội',
    ignoreDiacritics: 'Có',
    subject: 'Địa lý',
    grade: '4',
    difficulty: 'Dễ',
    rounds: 'Về đích',
    points: '20',
    time: '15',
  },
];

/** Chữ thường, bỏ dấu, bỏ ký tự phụ: "Thời gian (giây)" → "thoi gian giay". */
function simplify(value: string): string {
  return removeVietnameseDiacritics(value.normalize('NFC'))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const KEY_BY_TITLE = new Map<string, ColumnKey>(
  FILE_COLUMNS.flatMap(({ key, title, aliases }) =>
    [simplify(title), ...aliases].map((name) => [name, key] as const),
  ),
);

const ROUND_BY_NAME = new Map<string, RoundKey>([
  ...Object.entries(ROUND_LABELS).map(
    ([key, label]) => [simplify(label), key as RoundKey] as const,
  ),
  ['vuot chuong ngai vat', 'obstacle'],
  ['chuong ngai vat', 'obstacle'],
  ['cnv', 'obstacle'],
]);

const DIFFICULTY_BY_NAME = new Map<string, Difficulty>([
  ...Object.entries(DIFFICULTY_LABELS).map(
    ([key, label]) => [simplify(label), key as Difficulty] as const,
  ),
  ['tb', 'medium'],
  ['vua', 'medium'],
]);

const TYPE_BY_NAME = new Map<string, QuestionAnswer['type']>([
  ['trac nghiem', 'mcq'],
  ['tn', 'mcq'],
  ['dung sai', 'true_false'],
  ['ds', 'true_false'],
  ['tra loi ngan', 'short_answer'],
  ['tln', 'short_answer'],
]);

const TRUE_FALSE = new Map([
  ['dung', true],
  ['true', true],
  ['sai', false],
  ['false', false],
]);

function cellText(value: CellValue): string {
  if (value === null || value === undefined || value instanceof Date) return '';
  if (typeof value === 'boolean') return value ? 'Đúng' : 'Sai';
  // 0,1 + 0,2 trong Excel lưu thành 0.30000000000000004.
  if (typeof value === 'number') return String(Number(value.toPrecision(15)));
  return value.normalize('NFC').trim();
}

const splitList = (text: string, separator: RegExp) =>
  text
    .split(separator)
    .map((part) => part.trim())
    .filter(Boolean);

function findHeader(rows: CellValue[][]): { index: number; columns: Map<ColumnKey, number> } {
  for (const [index, row] of rows.slice(0, 10).entries()) {
    const columns = new Map<ColumnKey, number>();
    row.forEach((cell, i) => {
      const key = KEY_BY_TITLE.get(simplify(cellText(cell)));
      if (key && !columns.has(key)) columns.set(key, i);
    });
    if (columns.has('content') && columns.has('answer')) return { index, columns };
  }
  throw new QuestionFileError(
    'Không tìm thấy cột “Câu hỏi” và “Đáp án đúng”. Hãy dùng file mẫu và giữ nguyên dòng tiêu đề.',
  );
}

function parseRow(cells: Map<ColumnKey, CellValue>): FileQuestion | string[] {
  const errors: string[] = [];
  const text = (key: ColumnKey) => cellText(cells.get(key));

  for (const { key, title } of FILE_COLUMNS) {
    if (cells.get(key) instanceof Date) {
      errors.push(
        `Excel đã đổi ô “${title}” thành ngày tháng. Chọn định dạng Văn bản (Text) cho ô rồi gõ lại.`,
      );
    }
  }

  function lookup<T>(key: ColumnKey, names: Map<string, T>, allowed: string): T | null {
    const value = text(key);
    if (!value) return null;
    const found = names.get(simplify(value));
    if (found === undefined) {
      errors.push(`${titleOf(key)} “${value}” không hợp lệ (${allowed}).`);
      return null;
    }
    return found;
  }

  function wholeNumber(key: ColumnKey, min: number, max: number): number | null {
    const value = text(key);
    if (!value) return null;
    // Chấp nhận "Lớp 5", "15 giây".
    const digits = /^\D*(\d+)\D*$/.exec(value)?.[1];
    const number = digits === undefined ? Number.NaN : Number(digits);
    if (/[-.,]/.test(value) || !(number >= min && number <= max)) {
      errors.push(`${titleOf(key)} “${value}” phải là số nguyên từ ${min} đến ${max}.`);
      return null;
    }
    return number;
  }

  const options = ([0, 1, 2, 3, 4, 5] as const).map((i) => text(`option${i}`));
  const lastOption = options.findLastIndex(Boolean);
  const answer = text('answer');
  const answerIsDate = cells.get('answer') instanceof Date;
  if (!text('content')) errors.push('Thiếu nội dung câu hỏi.');
  if (!answer && !answerIsDate) errors.push('Thiếu đáp án đúng.');

  const typeText = text('type');
  const declared = lookup('type', TYPE_BY_NAME, 'Trắc nghiệm, Đúng/Sai, Trả lời ngắn');
  const trueFalse = TRUE_FALSE.get(simplify(answer));
  const type =
    declared ?? (lastOption >= 0 ? 'mcq' : trueFalse === undefined ? 'short_answer' : 'true_false');

  let parsedAnswer: z.input<typeof questionInputSchema>['answer'] | null = null;
  if (typeText && !declared) {
    // Đã báo lỗi loại câu hỏi; không đoán tiếp để khỏi báo thêm lỗi thừa.
  } else if (type === 'mcq') {
    const used = options.slice(0, lastOption + 1);
    const gap = used.findIndex((option) => !option);
    if (used.length < 2) errors.push('Câu trắc nghiệm cần ít nhất 2 phương án.');
    else if (gap >= 0) errors.push(`Phương án ${OPTION_KEYS[gap]} đang để trống.`);
    else if (answer) {
      const letter = /^(?:phương án |đáp án )?([a-f])[.)]?$/i.exec(answer)?.[1]?.toUpperCase();
      const byLetter = OPTION_KEYS.findIndex((key) => key === letter);
      const same = (option: string) => option.toLowerCase() === answer.toLowerCase();
      const index = letter ? byLetter : used.findIndex(same);
      if (index < 0 || index >= used.length) {
        errors.push(
          `Đáp án đúng “${answer}” không khớp phương án nào (ghi A–${OPTION_KEYS[used.length - 1]}).`,
        );
      } else parsedAnswer = { type: 'mcq', options: used, correctIndex: index };
    }
  } else if (type === 'true_false') {
    if (trueFalse !== undefined) parsedAnswer = { type: 'true_false', correct: trueFalse };
    else if (answer) errors.push(`Đáp án đúng “${answer}” phải là Đúng hoặc Sai.`);
  } else if (answer) {
    const accepted = splitList(text('accepted'), /[;|\n]/);
    // Số lẻ: Excel tiếng Việt hiện 3,14 nhưng lưu 3.14; chấp nhận cả hai cách viết.
    const raw = cells.get('answer');
    const decimal = typeof raw === 'number' && !Number.isInteger(raw);
    parsedAnswer = {
      type: 'short_answer',
      answer: decimal ? answer.replace('.', ',') : answer,
      acceptedAnswers: decimal ? [answer, ...accepted] : accepted,
      ignoreDiacritics:
        lookup(
          'ignoreDiacritics',
          new Map([
            ['co', true],
            ['x', true],
            ['dung', true],
            ['khong', false],
            ['sai', false],
          ]),
          'Có hoặc Không',
        ) ?? false,
    };
  }

  const rounds: RoundKey[] = [];
  for (const name of splitList(text('rounds'), /[,;|\n]/)) {
    const round = ROUND_BY_NAME.get(simplify(name));
    if (round) rounds.push(round);
    else {
      errors.push(
        `Vòng thi “${name}” không hợp lệ (Khởi động, Vượt chướng ngại vật, Tăng tốc, Về đích).`,
      );
    }
  }

  const input = {
    content: text('content'),
    answer: parsedAnswer,
    explanation: text('explanation') || null,
    subject: text('subject') || null,
    topic: text('topic') || null,
    grade: wholeNumber('grade', MIN_GRADE, MAX_GRADE),
    difficulty: lookup('difficulty', DIFFICULTY_BY_NAME, 'Dễ, Trung bình, Khó'),
    rounds,
    defaultPoints: wholeNumber('points', 0, 1000),
    defaultTimeSeconds: wholeNumber('time', 1, 600),
    tags: splitList(text('tags'), /[,;|\n]/),
  };
  if (errors.length > 0) return errors;
  // Độ dài và số lượng tối đa: cùng schema với server.
  const result = questionInputSchema.safeParse(input);
  return result.success ? result.data : [...new Set(result.error.issues.map((i) => i.message))];
}

/** Kiểm tra một câu có sẵn từng ô (đoạn văn bản dán vào, DL-059): câu hỏi hoặc danh sách lỗi. */
export function parseQuestionCells(
  cells: Partial<Record<ColumnKey, string>>,
): FileQuestion | string[] {
  return parseRow(new Map(Object.entries(cells) as [ColumnKey, string][]));
}

function titleOf(key: ColumnKey): string {
  return FILE_COLUMNS.find((column) => column.key === key)?.title ?? key;
}

/** Tách bảng thành câu hỏi hợp lệ và danh sách dòng lỗi. Dòng trống bị bỏ qua. */
export function parseQuestionRows(rows: CellValue[][]): ParsedFile {
  const header = findHeader(rows);
  const result: ParsedFile = { questions: [], problems: [], examples: 0 };
  for (let index = header.index + 1; index < rows.length; index += 1) {
    const cells = new Map<ColumnKey, CellValue>();
    for (const [key, column] of header.columns) cells.set(key, rows[index]?.[column]);
    if (![...cells.values()].some((cell) => cell instanceof Date || cellText(cell))) continue;
    const content = cellText(cells.get('content'));
    if (content.startsWith(EXAMPLE_PREFIX)) {
      result.examples += 1;
      continue;
    }
    const parsed = parseRow(cells);
    if (Array.isArray(parsed)) result.problems.push({ row: index + 1, content, errors: parsed });
    else result.questions.push({ row: index + 1, question: parsed });
  }
  return result;
}

/** Đọc CSV (RFC 4180): tự nhận dấu phân cách phẩy, chấm phẩy (Excel tiếng Việt) hoặc tab. */
export function parseCsv(source: string): string[][] {
  const text = source.replace(/^\uFEFF/, '');
  const firstLine = text.split(/\r?\n/, 1)[0]?.replace(/"[^"]*"/g, '') ?? '';
  const count = (separator: string) => firstLine.split(separator).length;
  const separator = [',', ';', '\t'].reduce((best, s) => (count(s) > count(best) ? s : best));

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i]!;
    if (quoted) {
      if (char !== '"') cell += char;
      else if (text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else quoted = false;
    } else if (char === '"' && cell === '') quoted = true;
    else if (char === separator) {
      row.push(cell);
      cell = '';
    } else if (char === '\n') {
      rows.push([...row, cell.replace(/\r$/, '')]);
      row = [];
      cell = '';
    } else cell += char;
  }
  if (cell || row.length > 0) rows.push([...row, cell]);
  return rows;
}
