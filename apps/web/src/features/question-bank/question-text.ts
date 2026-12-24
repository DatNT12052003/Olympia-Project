import { OPTION_KEYS } from './qb-format';
import { type FileQuestion, parseQuestionCells, type RowProblem } from './question-file';

/**
 * Tách câu hỏi từ đoạn văn bản dán vào (Word, Zalo…) – DL-059. Mỗi câu gồm nội dung, các dòng
 * "A. …" với dấu * ở phương án đúng, hoặc dòng "Đáp án: …"; có thể thêm dòng "Giải thích: …".
 */

export interface TextQuestion {
  /** Dòng bắt đầu của câu trong đoạn dán (dòng đầu tiên là 1). */
  row: number;
  question: FileQuestion;
  source: string;
}

export interface TextProblem extends RowProblem {
  /** Nguyên văn của câu, để giữ lại câu lỗi trong ô dán cho người dùng sửa. */
  source: string;
}

export interface ParsedText {
  questions: TextQuestion[];
  problems: TextProblem[];
}

interface Block {
  row: number;
  source: string[];
  content: string[];
  options: string[];
  starred: number[];
  answer: string | null;
  explanation: string | null;
  errors: string[];
}

const NUMBERING = /^(?:(?:câu|bài)\s*(?:hỏi\s*)?\d+\s*(?:[.:)\-–]\s*|$)|\d+\s*[.)]\s+)/i;
const OPTION = /^(\*?)\s*([A-F])\s*(\*?)\s*[.)]\s*(.*)$/i;
const ANSWER = /^(?:đáp án(?: đúng)?|trả lời|đ\/án|đa)\s*[:=]\s*(.*)$/i;
/** "Đáp án B" không có dấu hai chấm: chỉ nhận khi theo sau là đúng một chữ cái. */
const ANSWER_LETTER = /^đáp án(?: đúng)?\s+([A-F])[.)]?$/i;
const EXPLANATION = /^(?:giải thích|lời giải)\s*:\s*(.*)$/i;

const markerOf = (index: number, lead: string) =>
  new RegExp(`${lead}(?=\\*?\\s*${OPTION_KEYS[index]}\\s*\\*?\\s*[.)]\\s*\\S)`);

/**
 * Tách các phương án viết chung một dòng: "A. 2   B. 3   C. 4". Chỉ cắt ở chữ cái kế tiếp theo
 * đúng thứ tự (viết hoa) để "Vitamin C. …" không bị cắt nhầm.
 */
function splitOptions(line: string): string[] {
  const parts: string[] = [];
  let rest = line;
  const first = OPTION.exec(line);
  let next: number;
  if (first) next = OPTION_KEYS.findIndex((key) => key === first[2]!.toUpperCase()) + 1;
  else {
    // Phương án nằm ngay sau câu hỏi: phải có cả A và B thì mới coi là phương án.
    const start = markerOf(0, '\\s').exec(line);
    if (!start || !markerOf(1, '\\s').test(line.slice(start.index + 1))) return [line];
    parts.push(line.slice(0, start.index));
    rest = line.slice(start.index + 1);
    next = 1;
  }
  while (next < OPTION_KEYS.length) {
    const cut = markerOf(next, '\\s').exec(rest);
    if (!cut) break;
    parts.push(rest.slice(0, cut.index));
    rest = rest.slice(cut.index + 1);
    next += 1;
  }
  return [...parts, rest].map((part) => part.trim());
}

function finish(block: Block, result: ParsedText): void {
  const errors = [...block.errors];
  const content = block.content.join('\n').trim();
  const { options, starred } = block;
  const source = block.source.join('\n').trim();
  let answer = block.answer ?? '';
  if (options.length > 0) {
    // "Đáp án: B. Hà Nội" → "B".
    answer = /^([A-F])\s*[.)]\s*\S/i.exec(answer)?.[1] ?? answer;
    const marked = starred.map((index) => OPTION_KEYS[index]!);
    if (marked.length > 1) errors.push(`Có ${marked.length} phương án được đánh dấu *.`);
    else if (marked.length === 1) {
      if (/^[A-F]$/i.test(answer) && answer.toUpperCase() !== marked[0])
        errors.push(`Dấu * ở phương án ${marked[0]} nhưng dòng đáp án ghi ${answer}.`);
      answer = marked[0]!;
    } else if (!answer) {
      errors.push('Chưa có đáp án đúng: thêm dấu * trước phương án đúng.');
    }
  } else if (!answer) {
    errors.push('Chưa có đáp án: thêm dòng “Đáp án: …” hoặc các phương án A, B, C, D.');
  }
  if (!content) errors.push('Thiếu nội dung câu hỏi.');

  if (errors.length === 0) {
    const [main = '', ...accepted] = options.length > 0 ? [answer] : answer.split(';');
    const parsed = parseQuestionCells({
      content,
      ...Object.fromEntries(options.map((option, i) => [`option${i}`, option])),
      answer: main,
      accepted: accepted.join(';'),
      explanation: block.explanation ?? '',
    });
    if (!Array.isArray(parsed)) {
      result.questions.push({ row: block.row, question: parsed, source });
      return;
    }
    errors.push(...parsed);
  }
  result.problems.push({ row: block.row, content, errors, source });
}

export function parseQuestionText(text: string): ParsedText {
  const blocks: Block[] = [];
  let afterBlank = false;

  const start = (row: number): Block => {
    const block: Block = {
      row,
      source: [],
      content: [],
      options: [],
      starred: [],
      answer: null,
      explanation: null,
      errors: [],
    };
    blocks.push(block);
    return block;
  };

  const lines = text
    .normalize('NFC')
    .replace(/[\u200b\ufeff]/g, '')
    .split(/\r?\n/);
  for (const [index, raw] of lines.entries()) {
    const row = index + 1;
    const line = raw.trim();
    if (!line) {
      afterBlank = true;
      continue;
    }

    const numbering = NUMBERING.exec(line)?.[0];
    let current = blocks.at(-1) ?? start(row);
    if (numbering !== undefined && current.source.length > 0) current = start(row);

    const parts = splitOptions(numbering ? line.slice(numbering.length) : line);
    for (const [partIndex, part] of parts.entries()) {
      if (!part) continue;
      // "Câu 5: A. Einstein là ai?": chữ cái ngay sau số câu thuộc về nội dung.
      if (numbering && partIndex === 0) {
        current.content.push(part);
        continue;
      }
      const answered = current.answer !== null || current.explanation !== null;
      const option = OPTION.exec(part);
      const letter = option ? OPTION_KEYS.findIndex((key) => key === option[2]!.toUpperCase()) : -1;
      // "C. Mác là ai?" mở đầu một câu là nội dung, không phải phương án C.
      const started = current.content.length > 0 && !answered;
      if (option && (letter === 0 || (started && (letter === 1 || current.options.length > 0)))) {
        if (letter === 0 && (current.options.length > 0 || answered)) current = start(row);
        const expected = current.options.length;
        if (letter > expected) current.errors.push(`Thiếu phương án ${OPTION_KEYS[expected]}.`);
        else if (letter < expected) current.errors.push(`Phương án ${OPTION_KEYS[letter]} bị lặp.`);
        const value = option[4]!.trim();
        const starred = Boolean(option[1] || option[3]) || /^\*|\*$/.test(value);
        if (starred) current.starred.push(letter);
        current.options.push(value.replace(/^\*\s*|\s*\*$/g, ''));
        continue;
      }
      const answer = ANSWER.exec(part) ?? ANSWER_LETTER.exec(part);
      if (answer && current.content.length + current.options.length > 0 && !answered) {
        current.answer = answer[1]!.trim();
        continue;
      }
      const explanation = EXPLANATION.exec(part);
      if (explanation && current.content.length > 0) {
        current.explanation = explanation[1]!.trim();
        continue;
      }
      if (current.explanation === '' && !afterBlank) {
        current.explanation = part;
        continue;
      }
      if (current.options.length > 0 || answered || (afterBlank && current.content.length > 0))
        current = start(row);
      current.content.push(part);
    }
    current.source.push(line);
    afterBlank = false;
  }

  const result: ParsedText = { questions: [], problems: [] };
  for (const block of blocks) finish(block, result);
  return result;
}
