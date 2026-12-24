import { describe, expect, it } from 'vitest';
import { type CellValue, parseCsv, parseQuestionRows, QuestionFileError } from './question-file';
import { createTemplateFile, readQuestionFile } from './question-file-io';

const HEADER = ['Câu hỏi', 'A', 'B', 'C', 'Đáp án đúng', 'Lớp', 'Độ khó', 'Vòng thi', 'Loại'];
const parse = (...rows: CellValue[][]) => parseQuestionRows([HEADER, ...rows]);
const only = (...cells: CellValue[]) => {
  const { questions, problems } = parse(cells);
  expect(problems).toEqual([]);
  return questions[0]!.question;
};
const errorsOf = (...cells: CellValue[]) => parse(cells).problems[0]?.errors.join(' ');

describe('Đọc câu hỏi từ bảng', () => {
  it('tự nhận loại câu hỏi và đáp án', () => {
    expect(only('5 × 6 = ?', 25, 30, 36, 30).answer).toEqual({
      type: 'mcq',
      options: ['25', '30', '36'],
      correctIndex: 1,
    });
    expect(only('Thủ đô?', 'Huế', 'Hà Nội', null, 'b.').answer).toMatchObject({ correctIndex: 1 });
    expect(only('Đúng không?', null, null, null, 'Sai').answer).toEqual({
      type: 'true_false',
      correct: false,
    });
    expect(only('Đúng không?', null, null, null, true).answer).toMatchObject({ correct: true });
    expect(only('Năm nào?', null, null, null, 1945).answer).toMatchObject({
      type: 'short_answer',
      answer: '1945',
    });
    expect(only('Số pi?', null, null, null, 3.14).answer).toMatchObject({
      answer: '3,14',
      acceptedAnswers: ['3.14'],
    });
  });

  it('đọc lớp, độ khó, vòng thi viết có dấu, không dấu hoặc viết tắt', () => {
    expect(only('Câu', 'x', 'y', '', 'A', 'Lớp 5', 'trung binh', 'Về đích, CNV')).toMatchObject({
      grade: 5,
      difficulty: 'medium',
      rounds: ['finish', 'obstacle'],
    });
  });

  it('báo lỗi đúng dòng, giữ lại các câu đúng, bỏ dòng trống và dòng ví dụ', () => {
    const result = parse(
      ['Câu đúng', 'x', 'y', '', 'A'],
      [null, null],
      ['Ví dụ: bỏ qua', 'x', 'y', '', 'A'],
      ['Câu sai', 'x', 'y', '', 'D', 13],
    );
    expect(result.questions.map((q) => q.row)).toEqual([2]);
    expect(result.examples).toBe(1);
    expect(result.problems).toEqual([
      {
        row: 5,
        content: 'Câu sai',
        errors: [
          'Đáp án đúng “D” không khớp phương án nào (ghi A–B).',
          'Lớp “13” phải là số nguyên từ 1 đến 12.',
        ],
      },
    ]);
  });

  it('giải thích lỗi cho từng trường hợp', () => {
    expect(errorsOf('', 'x', 'y', '', 'A')).toContain('Thiếu nội dung');
    expect(errorsOf('Câu', 'x', 'y', '', '')).toContain('Thiếu đáp án');
    expect(errorsOf('Câu', 'x', '', 'z', 'A')).toContain('Phương án B đang để trống');
    expect(errorsOf('Câu', 'x', '', '', 'A')).toContain('ít nhất 2 phương án');
    expect(errorsOf('Câu', '', '', '', new Date())).toContain('thành ngày tháng');
    expect(errorsOf('Câu', '', '', '', 'x', '', 'siêu khó')).toContain('Độ khó “siêu khó”');
    expect(errorsOf('Câu', '', '', '', 'x', '', '', 'Bán kết')).toContain('Vòng thi “Bán kết”');
    expect(errorsOf('Câu', '', '', '', 'x', '', '', '', 'Ghép đôi')).toContain('Loại “Ghép đôi”');
    expect(errorsOf('a'.repeat(2001), '', '', '', 'x')).toContain('tối đa 2000 ký tự');
    expect(() => parseQuestionRows([['Họ tên', 'Điểm']])).toThrow(QuestionFileError);
  });
});

describe('Đọc tệp', () => {
  it('CSV: dấu chấm phẩy, ô có ngoặc kép, xuống dòng và BOM', () => {
    expect(parseCsv('\uFEFFCâu hỏi;Đáp án\r\n"Nói ""chào""; rồi\nđi";x\r\n;')).toEqual([
      ['Câu hỏi', 'Đáp án'],
      ['Nói "chào"; rồi\nđi', 'x'],
      ['', ''],
    ]);
    expect(parseCsv('a,b\n1,"2,3"')).toEqual([
      ['a', 'b'],
      ['1', '2,3'],
    ]);
  });

  it('từ chối CSV sai mã chữ và định dạng không hỗ trợ', async () => {
    const legacy = new File([new Uint8Array([0x43, 0xe2, 0x75])], 'cu.csv');
    await expect(readQuestionFile(legacy)).rejects.toThrow(/UTF-8/);
    await expect(readQuestionFile(new File(['x'], 'cu.xls'))).rejects.toThrow(/\.xlsx/);
    await expect(readQuestionFile(new File(['x'], 'hong.xlsx'))).rejects.toThrow(/Không đọc được/);
    await expect(readQuestionFile(new File(['x'], 'anh.png'))).rejects.toThrow(/Chỉ nhận/);
  });

  it('file mẫu đọc lại được: các dòng ví dụ đều bị bỏ qua', async () => {
    const template = new File([await createTemplateFile()], 'mau.xlsx');
    expect(await readQuestionFile(template)).toEqual({ questions: [], problems: [], examples: 3 });
  });
});
