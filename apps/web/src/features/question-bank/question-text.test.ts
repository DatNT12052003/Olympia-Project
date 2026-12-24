import { describe, expect, it } from 'vitest';
import { answerSummary } from './qb-format';
import { parseQuestionText } from './question-text';

const summary = (text: string) =>
  parseQuestionText(text).questions.map(({ row, question }) => [
    row,
    question.content,
    answerSummary(question.answer),
  ]);

describe('parseQuestionText (DL-059)', () => {
  it('đọc cả ba dạng câu, có hoặc không đánh số', () => {
    const text = [
      'Câu 1: Thủ đô của Việt Nam là gì?',
      'A. Huế',
      '*B. Hà Nội',
      'C. Đà Nẵng',
      '',
      'Trái Đất quay quanh Mặt Trời.',
      'Đáp án: Đúng',
      'Giải thích: Một vòng hết khoảng 365 ngày.',
      '',
      '3. Thủ đô nước Pháp?',
      'Đáp án: Paris; Pa-ri',
    ].join('\n');
    const { questions, problems } = parseQuestionText(text);

    expect(problems).toEqual([]);
    expect(questions.map((q) => [q.row, q.question.content, q.question.answer])).toEqual([
      [
        1,
        'Thủ đô của Việt Nam là gì?',
        { type: 'mcq', options: ['Huế', 'Hà Nội', 'Đà Nẵng'], correctIndex: 1 },
      ],
      [6, 'Trái Đất quay quanh Mặt Trời.', { type: 'true_false', correct: true }],
      [
        10,
        'Thủ đô nước Pháp?',
        {
          type: 'short_answer',
          answer: 'Paris',
          acceptedAnswers: ['Pa-ri'],
          ignoreDiacritics: false,
        },
      ],
    ]);
    expect(questions[1]?.question.explanation).toBe('Một vòng hết khoảng 365 ngày.');
  });

  it('nhận dòng trống chen giữa của Word, phương án chung dòng và các kiểu ghi đáp án', () => {
    expect(
      summary(
        [
          'Câu 1. 1 + 1 = ?',
          '',
          'A. 1\tB. 2\tC. 3',
          '',
          'D. 4',
          '',
          'Đáp án: B. 2',
          '',
          'Câu 2) 2 + 2 = ? A) 3 B) 4*',
          'Bài 3: 3 + 3 = ?',
          'a. 6',
          'b. 7',
          'Đáp án đúng A',
        ].join('\r\n'),
      ),
    ).toEqual([
      [1, '1 + 1 = ?', 'B. 2'],
      [9, '2 + 2 = ?', 'B. 4'],
      [10, '3 + 3 = ?', 'A. 6'],
    ]);
  });

  it('không nhầm chữ cái hoặc con số trong nội dung với phương án hay số câu', () => {
    expect(
      summary(
        [
          'Câu 1: A. Einstein sinh năm nào?',
          'Đáp án: 1879',
          '',
          'C. Mác là người nước nào?',
          'Đáp án: Đức',
          '',
          'Cam có nhiều chất gì?',
          '*A. Vitamin C. Tốt cho sức khỏe',
          'B. Đạm',
          '',
          '3.14 là giá trị gần đúng của số nào?',
          'Đáp án: Pi',
        ].join('\n'),
      ),
    ).toEqual([
      [1, 'A. Einstein sinh năm nào?', '1879'],
      [4, 'C. Mác là người nước nào?', 'Đức'],
      [7, 'Cam có nhiều chất gì?', 'A. Vitamin C. Tốt cho sức khỏe'],
      [11, '3.14 là giá trị gần đúng của số nào?', 'Pi'],
    ]);
  });

  it('giữ nội dung nhiều dòng', () => {
    expect(
      summary('Đọc hai câu thơ:\nCon cò bay lả bay la\nLoài chim nào?\nĐáp án: Con cò'),
    ).toEqual([[1, 'Đọc hai câu thơ:\nCon cò bay lả bay la\nLoài chim nào?', 'Con cò']]);
  });

  it('báo lỗi theo câu và giữ nguyên văn để sửa', () => {
    const { questions, problems } = parseQuestionText(
      [
        'Câu 1: Thiếu dấu sao?',
        'A. Một',
        'B. Hai',
        '',
        'Câu 2: Hai dấu sao?',
        '*A. Một',
        '*B. Hai',
        '',
        'Câu 3: Nhảy chữ cái?',
        '*A. Một',
        'C. Ba',
        '',
        'Câu 4: Quên đáp án',
        '',
        'Câu 5: Câu đúng?',
        'Đáp án: Sai',
        '',
        'Câu 6: Hai nơi khác nhau?',
        '*A. Một',
        'B. Hai',
        'Đáp án: B',
      ].join('\n'),
    );

    expect(questions.map((q) => q.question.content)).toEqual(['Câu đúng?']);
    expect(problems.map((p) => [p.row, p.errors])).toEqual([
      [1, ['Chưa có đáp án đúng: thêm dấu * trước phương án đúng.']],
      [5, ['Có 2 phương án được đánh dấu *.']],
      [9, ['Thiếu phương án B.']],
      [13, ['Chưa có đáp án: thêm dòng “Đáp án: …” hoặc các phương án A, B, C, D.']],
      [18, ['Dấu * ở phương án A nhưng dòng đáp án ghi B.']],
    ]);
    expect(problems[0]?.source).toBe('Câu 1: Thiếu dấu sao?\nA. Một\nB. Hai');
    expect(parseQuestionText('  \n\n').problems).toEqual([]);
  });
});
