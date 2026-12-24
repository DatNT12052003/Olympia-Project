import type { QuestionSetDetail, QuestionView, ReviewDetail } from '@olympia/shared';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import {
  errorResponse,
  makeUser,
  mockApi,
  sessionResponse,
  withStoredSession,
} from '../../test/mock-api';
import { jsonResponse, renderApp } from '../../test/render';

const Q1 = '00000000-0000-4000-8000-0000000000d1';
const SET_ID = '00000000-0000-4000-8000-0000000000e1';
const VERSION_ID = '00000000-0000-4000-8000-0000000000f1';
const now = new Date().toISOString();

function question(overrides: Partial<QuestionView> = {}): QuestionView {
  return {
    id: Q1,
    content: 'Hình chóp tứ giác đều có bao nhiêu mặt phẳng đối xứng?',
    answer: { type: 'mcq', options: ['2', '3', '4', '6'], correctIndex: 2 },
    explanation: null,
    media: null,
    subject: 'Toán',
    topic: null,
    grade: 11,
    difficulty: 'medium',
    rounds: ['warmup'],
    defaultPoints: null,
    defaultTimeSeconds: null,
    tags: ['hình chóp'],
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

function setDetail(overrides: Partial<QuestionSetDetail> = {}): QuestionSetDetail {
  return {
    id: SET_ID,
    name: 'Hình học không gian 11',
    description: null,
    subject: 'Toán',
    grade: 11,
    questionCount: 1,
    roundCounts: { warmup: 1 },
    publication: { approved: null, pending: null, rejected: null },
    updatedAt: now,
    items: [{ round: 'warmup', question: question() }],
    ...overrides,
  };
}

function signIn(systemRole: 'member' | 'manager' = 'member') {
  withStoredSession();
  return sessionResponse(makeUser({ systemRole }));
}

const facets = () => jsonResponse({ subjects: ['Toán'], grades: [11], total: 1 });

describe('Ngân hàng câu hỏi', () => {
  it('liệt kê câu hỏi, lọc theo vòng và ẩn câu đã chọn', async () => {
    const session = signIn();
    const { requests } = mockApi({
      'POST /auth/refresh': () => jsonResponse(session),
      'GET /questions/facets': facets,
      'GET /questions': () =>
        jsonResponse({ items: [question()], page: 1, pageSize: 20, total: 1 }),
      'GET /question-sets': () => jsonResponse({ items: [] }),
      'GET /public-question-sets': () => jsonResponse({ items: [] }),
      'POST /questions/delete': () => jsonResponse({ deleted: 1 }),
    });
    renderApp('/ngan-hang?tab=cau-hoi');

    const table = await screen.findByRole('table', { name: 'Câu hỏi trong ngân hàng của bạn' });
    expect(within(table).getByText('Trắc nghiệm')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Kho câu hỏi · 1' })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    await userEvent.selectOptions(screen.getByLabelText('Vòng'), 'finish');
    await waitFor(() =>
      expect(
        requests.some((r) => r.path.startsWith('/questions?') && r.path.includes('round=finish')),
      ).toBe(true),
    );

    await userEvent.click(screen.getByRole('checkbox', { name: /Chọn câu: Hình chóp/ }));
    expect(screen.getByText('Đã chọn 1 câu')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Ẩn câu hỏi' }));
    await userEvent.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Ẩn câu hỏi' }),
    );

    expect(await screen.findByText('Đã ẩn 1 câu hỏi.')).toBeInTheDocument();
    expect(requests.find((r) => r.path === '/questions/delete')?.body).toEqual({ ids: [Q1] });
  });
});

describe('Soạn câu hỏi', () => {
  it('báo lỗi khi thiếu nội dung, lưu câu trắc nghiệm với đáp án đúng đã chọn', async () => {
    const session = signIn();
    const { requests } = mockApi({
      'POST /auth/refresh': () => jsonResponse(session),
      'GET /questions/facets': facets,
      'POST /questions': () => jsonResponse({ question: question() }, 201),
      'GET /questions': () => jsonResponse({ items: [], page: 1, pageSize: 20, total: 0 }),
      'GET /question-sets': () => jsonResponse({ items: [] }),
      'GET /public-question-sets': () => jsonResponse({ items: [] }),
    });
    const { router } = renderApp('/ngan-hang/cau-hoi/moi');

    await userEvent.click(await screen.findByRole('button', { name: 'Lưu câu hỏi' }));
    expect(await screen.findByLabelText('Câu hỏi')).toHaveAccessibleDescription(
      'Nhập nội dung câu hỏi.',
    );

    await userEvent.type(screen.getByLabelText('Câu hỏi'), 'Thủ đô của Việt Nam?');
    for (const [key, text] of [
      ['A', 'Huế'],
      ['B', 'Hà Nội'],
      ['C', 'Đà Nẵng'],
      ['D', 'Sài Gòn'],
    ] as const) {
      await userEvent.type(screen.getByLabelText(`Phương án ${key}`), text);
    }
    // Không chọn sẵn đáp án A: quên chọn thì được nhắc.
    await userEvent.click(screen.getByRole('button', { name: 'Lưu câu hỏi' }));
    expect(screen.getByText('Bấm vào chữ cái của phương án đúng.')).toBeInTheDocument();
    await userEvent.click(screen.getByLabelText('Phương án B là đáp án đúng'));
    await userEvent.click(screen.getByText(/Thêm ảnh, giải thích/));
    await userEvent.click(screen.getByLabelText('Tăng tốc'));
    await userEvent.click(screen.getByRole('button', { name: 'Lưu câu hỏi' }));

    await waitFor(() => expect(router.state.location.pathname).toBe('/ngan-hang'));
    expect(
      requests.find((r) => r.method === 'POST' && r.path === '/questions')?.body,
    ).toMatchObject({
      content: 'Thủ đô của Việt Nam?',
      answer: { type: 'mcq', options: ['Huế', 'Hà Nội', 'Đà Nẵng', 'Sài Gòn'], correctIndex: 1 },
      rounds: ['acceleration'],
    });
  });

  it('thử so khớp câu trả lời ngắn theo BR-QB-01', async () => {
    const session = signIn();
    mockApi({ 'POST /auth/refresh': () => jsonResponse(session), 'GET /questions/facets': facets });
    renderApp('/ngan-hang/cau-hoi/moi');

    await userEvent.click(await screen.findByRole('radio', { name: 'Trả lời ngắn' }));
    await userEvent.type(screen.getByLabelText('Đáp án'), 'Hà Nội');
    const tester = screen.getByLabelText('Thử câu trả lời của người chơi');
    await userEvent.type(tester, '  hà   NỘI ');
    expect(screen.getByText('✓ Khớp đáp án')).toBeInTheDocument();

    await userEvent.clear(tester);
    await userEvent.type(tester, 'ha noi');
    expect(screen.getByText('Không khớp – chờ Host xác nhận')).toBeInTheDocument();
    await userEvent.click(screen.getByLabelText(/Gõ không dấu vẫn đúng/));
    expect(screen.getByText('✓ Khớp đáp án')).toBeInTheDocument();
  });
});

describe('Bộ đề', () => {
  it('gửi bộ đề cho Manager duyệt', async () => {
    const session = signIn();
    const { requests } = mockApi({
      'POST /auth/refresh': () => jsonResponse(session),
      [`GET /question-sets/${SET_ID}`]: () => jsonResponse({ set: setDetail() }),
      [`POST /question-sets/${SET_ID}/publish`]: () =>
        jsonResponse({
          set: setDetail({
            publication: {
              approved: null,
              pending: { versionId: VERSION_ID, versionNo: 1, submittedAt: now },
              rejected: null,
            },
          }),
        }),
      'GET /question-sets': () => jsonResponse({ items: [] }),
    });
    renderApp(`/ngan-hang/bo-de/${SET_ID}`);

    expect(
      await screen.findByRole('heading', { name: 'Hình học không gian 11' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Khởi động/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Chia sẻ public' }));

    expect(await screen.findByText('Đã gửi bộ đề cho Manager duyệt.')).toBeInTheDocument();
    expect(screen.getByText(/đang chờ Manager duyệt/)).toBeInTheDocument();
    expect(requests.some((r) => r.path === `/question-sets/${SET_ID}/publish`)).toBe(true);
  });
});

describe('Soạn ngay trong bộ đề (DL-059)', () => {
  const ids = [1, 2, 3].map((n) => `00000000-0000-4000-8000-0000000000a${n}`);
  const [idA, idB, idC] = ids as [string, string, string];
  const item = (id: string, content: string, round: 'warmup' | 'finish') => ({
    round,
    question: question({ id, content }),
  });

  function openSet(items: QuestionSetDetail['items'], extra: Parameters<typeof mockApi>[0] = {}) {
    const session = signIn();
    const set = setDetail({ items, questionCount: items.length });
    const { requests } = mockApi({
      'POST /auth/refresh': () => jsonResponse(session),
      'GET /questions/facets': facets,
      'GET /question-sets': () => jsonResponse({ items: [] }),
      [`GET /question-sets/${SET_ID}`]: () => jsonResponse({ set }),
      ...extra,
    });
    renderApp(`/ngan-hang/bo-de/${SET_ID}`);
    return { requests, set };
  }

  it('mở ngân hàng là thấy bộ đề, có hướng dẫn khi chưa có bộ nào', async () => {
    const session = signIn();
    mockApi({
      'POST /auth/refresh': () => jsonResponse(session),
      'GET /questions/facets': facets,
      'GET /question-sets': () => jsonResponse({ items: [] }),
      'GET /public-question-sets': () => jsonResponse({ items: [] }),
    });
    renderApp('/ngan-hang');

    expect(await screen.findByText('Bạn chưa có bộ đề nào.')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Bộ đề của tôi · 0' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.queryByRole('link', { name: 'Thêm câu hỏi' })).not.toBeInTheDocument();
  });

  it('soạn liền nhiều câu trong một vòng, bỏ ô phương án trống ở cuối', async () => {
    const path = `/question-sets/${SET_ID}/questions`;
    const { requests } = openSet([], {
      [`POST ${path}`]: () => jsonResponse({ set: setDetail() }, 201),
    });

    const group = await screen.findByRole('group', { name: 'Thêm câu vào Khởi động' });
    await userEvent.click(within(group).getByRole('button', { name: 'Soạn câu mới' }));
    const form = screen.getByRole('form', { name: 'Câu mới · Khởi động' });
    expect(within(form).getByLabelText('Câu hỏi')).toHaveFocus();

    await userEvent.type(within(form).getByLabelText('Câu hỏi'), '1 + 1 = ?');
    // Enter ở ô phương án chuyển sang ô kế tiếp, chưa gửi form.
    await userEvent.type(within(form).getByLabelText('Phương án A'), '2{Enter}3');
    expect(within(form).getByLabelText('Phương án B')).toHaveValue('3');
    await userEvent.click(within(form).getByLabelText('Phương án A là đáp án đúng'));
    await userEvent.click(within(form).getByRole('button', { name: 'Lưu và thêm câu tiếp' }));

    expect(await within(form).findByText(/Đã lưu 1 câu/)).toBeInTheDocument();
    expect(within(form).getByLabelText('Câu hỏi')).toHaveValue('');
    expect(within(form).getByLabelText('Câu hỏi')).toHaveFocus();
    expect(within(form).getByLabelText('Phương án A là đáp án đúng')).not.toBeChecked();
    expect(requests.find((r) => r.method === 'POST' && r.path === path)?.body).toMatchObject({
      round: 'warmup',
      question: {
        content: '1 + 1 = ?',
        answer: { type: 'mcq', options: ['2', '3'], correctIndex: 0 },
        // Lấy theo bộ đề.
        subject: 'Toán',
        grade: 11,
      },
    });

    await userEvent.click(within(form).getByRole('button', { name: 'Xong' }));
    expect(screen.queryByRole('form')).not.toBeInTheDocument();
  });

  it('giữ nội dung đang soạn khi lưu lỗi; vòng Vượt CNV chỉ soạn câu trả lời ngắn', async () => {
    openSet([], {
      [`POST /question-sets/${SET_ID}/questions`]: () =>
        errorResponse(409, 'CONFLICT', 'Bộ đề tối đa 200 câu hỏi.'),
    });

    const group = await screen.findByRole('group', { name: 'Thêm câu vào Vượt CNV' });
    await userEvent.click(within(group).getByRole('button', { name: 'Soạn câu mới' }));
    const form = screen.getByRole('form', { name: 'Câu mới · Vượt CNV' });
    expect(within(form).queryByRole('radio')).not.toBeInTheDocument();
    await userEvent.type(within(form).getByLabelText('Câu hỏi'), 'Từ khóa?');
    await userEvent.type(within(form).getByLabelText('Đáp án'), 'Biển');
    await userEvent.click(within(form).getByRole('button', { name: 'Lưu' }));

    expect(await within(form).findByText('Bộ đề tối đa 200 câu hỏi.')).toBeInTheDocument();
    expect(within(form).getByLabelText('Câu hỏi')).toHaveValue('Từ khóa?');
  });

  it('đổi thứ tự trong cùng vòng dù câu của vòng khác nằm xen giữa', async () => {
    const { requests, set } = openSet(
      [item(idA, 'Câu A', 'warmup'), item(idB, 'Câu B', 'finish'), item(idC, 'Câu C', 'warmup')],
      { [`PUT /question-sets/${SET_ID}/items`]: () => jsonResponse({ set: setDetail() }) },
    );
    expect(set.items).toHaveLength(3);

    await userEvent.click(await screen.findByRole('button', { name: 'Đưa câu 2 Khởi động lên' }));
    await waitFor(() =>
      expect(requests.find((r) => r.method === 'PUT')?.body).toEqual({
        items: [
          { questionId: idC, round: 'warmup' },
          { questionId: idB, round: 'finish' },
          { questionId: idA, round: 'warmup' },
        ],
      }),
    );
  });

  it('dán nhiều câu: xem trước, lưu câu đúng và giữ lại câu lỗi để sửa', async () => {
    const { requests } = openSet([], {
      'POST /questions/import': () =>
        jsonResponse({ created: 1, reused: 0, added: 1, setId: SET_ID }, 201),
    });

    const group = await screen.findByRole('group', { name: 'Thêm câu vào Tăng tốc' });
    await userEvent.click(within(group).getByRole('button', { name: 'Dán nhiều câu' }));
    const dialog = screen.getByRole('dialog');
    const box = within(dialog).getByLabelText('Các câu hỏi');
    await userEvent.click(box);
    await userEvent.paste('Câu 1: 1 + 1 = ?\nA. 1\n*B. 2\n\nCâu 2: Quên đánh dấu?\nA. Một\nB. Hai');

    expect(within(dialog).getByText('Xem trước: 1 câu dùng được')).toBeInTheDocument();
    expect(within(dialog).getByText('✓ B. 2')).toBeInTheDocument();
    expect(within(dialog).getByText('Dòng 5')).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Thêm 1 câu' }));

    expect(await within(dialog).findByText(/Còn 1 câu cần sửa/)).toBeInTheDocument();
    expect(box).toHaveValue('Câu 2: Quên đánh dấu?\nA. Một\nB. Hai');
    expect(requests.find((r) => r.path === '/questions/import')?.body).toMatchObject({
      target: { kind: 'set', setId: SET_ID },
      questions: [{ content: '1 + 1 = ?', rounds: ['acceleration'] }],
    });
  });

  it('lấy câu có sẵn vào vòng, không chọn lại được câu đã có trong bộ', async () => {
    const { requests } = openSet([item(idA, 'Câu A', 'warmup')], {
      'GET /questions': () =>
        jsonResponse({
          items: [question({ id: idA, content: 'Câu A' }), question({ id: idB, content: 'Câu B' })],
          page: 1,
          pageSize: 20,
          total: 2,
        }),
      [`POST /question-sets/${SET_ID}/items`]: () => jsonResponse({ added: 1, set: setDetail() }),
    });

    const group = await screen.findByRole('group', { name: 'Thêm câu vào Về đích' });
    await userEvent.click(within(group).getByRole('button', { name: 'Lấy câu có sẵn' }));
    const dialog = screen.getByRole('dialog');
    expect(await within(dialog).findByRole('checkbox', { name: /Câu A/ })).toBeDisabled();
    await userEvent.click(within(dialog).getByRole('checkbox', { name: /Câu B/ }));
    await userEvent.click(within(dialog).getByRole('button', { name: 'Thêm 1 câu' }));

    expect(await screen.findByText('Đã thêm 1 câu vào Về đích.')).toBeInTheDocument();
    expect(requests.find((r) => r.path === `/question-sets/${SET_ID}/items`)?.body).toEqual({
      questionIds: [idB],
      round: 'finish',
    });
  });
});

describe('Nhập câu hỏi từ file (DL-058)', () => {
  it('xem trước, báo dòng lỗi rồi chỉ nhập câu hợp lệ vào bộ đề mới', async () => {
    const session = signIn();
    const { requests } = mockApi({
      'POST /auth/refresh': () => jsonResponse(session),
      'GET /question-sets': () => jsonResponse({ items: [] }),
      'POST /questions/import': () =>
        jsonResponse({ created: 1, reused: 1, added: 2, setId: SET_ID }, 201),
    });
    renderApp('/ngan-hang/nhap');

    const csv = [
      'Câu hỏi,A,B,Đáp án,Vòng thi',
      '1 + 1 = ?,2,3,A,Khởi động',
      'Thủ đô nước Pháp?,,,Paris,',
      'Thiếu đáp án,,,,',
    ].join('\n');
    await userEvent.upload(
      await screen.findByLabelText('Chọn file câu hỏi'),
      new File([csv], 'de_cuoi-tuan.csv', { type: 'text/csv' }),
    );

    expect(await screen.findByText('1 dòng có lỗi và sẽ không được nhập')).toBeInTheDocument();
    expect(screen.getByText('Dòng 4')).toBeInTheDocument();
    expect(screen.getByRole('table', { name: 'Câu hỏi sẽ được nhập' })).toHaveTextContent('Paris');
    expect(screen.getByLabelText('Tên bộ đề')).toHaveValue('de cuoi tuan');
    await userEvent.click(screen.getByRole('button', { name: 'Nhập 2 câu hỏi' }));

    expect(await screen.findByRole('link', { name: 'Mở bộ đề' })).toHaveAttribute(
      'href',
      `/ngan-hang/bo-de/${SET_ID}`,
    );
    expect(screen.getByText(/1 câu trùng/)).toBeInTheDocument();
    const sent = requests.find((r) => r.path === '/questions/import')?.body as {
      questions: { content: string; rounds: string[] }[];
      target: unknown;
    };
    expect(sent.target).toEqual({ kind: 'new_set', name: 'de cuoi tuan' });
    expect(sent.questions.map((q) => [q.content, q.rounds])).toEqual([
      ['1 + 1 = ?', ['warmup']],
      ['Thủ đô nước Pháp?', []],
    ]);
  });
});

describe('Duyệt bộ câu hỏi public', () => {
  const review: ReviewDetail = {
    versionId: VERSION_ID,
    setId: SET_ID,
    versionNo: 2,
    name: 'Hình học không gian 11',
    ownerName: 'Cô Thu Hà',
    questionCount: 1,
    kind: 'update',
    submittedAt: now,
    description: null,
    subject: 'Toán',
    grade: 11,
    status: 'pending',
    approvedVersionNo: 1,
    mediaCount: 0,
    changes: [
      {
        kind: 'changed',
        question: { ...question(), sourceQuestionId: Q1 },
      },
    ],
    items: [{ round: 'warmup', question: { ...question(), sourceQuestionId: Q1 } }],
  };

  it('Manager thấy hàng đợi, phải nhập lý do khi từ chối, duyệt được', async () => {
    const session = signIn('manager');
    let approved = false;
    const { requests } = mockApi({
      'POST /auth/refresh': () => jsonResponse(session),
      'GET /admin/organizations': () => jsonResponse({ items: [] }),
      // Sau khi duyệt, hàng đợi rỗng (panel chi tiết bị gỡ khỏi màn hình).
      'GET /moderation/question-sets': () =>
        jsonResponse({
          items: approved
            ? []
            : [
                {
                  versionId: VERSION_ID,
                  setId: SET_ID,
                  versionNo: 2,
                  name: review.name,
                  ownerName: review.ownerName,
                  questionCount: 1,
                  kind: 'update',
                  submittedAt: now,
                },
              ],
        }),
      [`GET /moderation/question-sets/${VERSION_ID}`]: () => jsonResponse({ version: review }),
      [`POST /moderation/question-sets/${VERSION_ID}/approve`]: () => {
        approved = true;
        return new Response(null, { status: 204 });
      },
    });
    renderApp('/quan-tri/duyet-noi-dung');

    expect(
      await screen.findByRole('heading', { name: 'Hình học không gian 11' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('1 bộ chờ duyệt')).toBeInTheDocument();
    expect(screen.getByText('Câu thay đổi so với bản 1')).toBeInTheDocument();
    expect(screen.getByText('Sửa')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Từ chối' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Lý do tối thiểu 5 ký tự.');

    await userEvent.click(screen.getByRole('button', { name: 'Duyệt và công khai' }));
    expect(await screen.findByText(/Đã duyệt “Hình học không gian 11”/)).toBeInTheDocument();
    expect(requests.some((r) => r.path === `/moderation/question-sets/${VERSION_ID}/approve`)).toBe(
      true,
    );
  });
});
