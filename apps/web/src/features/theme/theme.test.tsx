import type { SystemSettings, UiTheme } from '@olympia/shared';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  errorResponse,
  makeUser,
  mockApi,
  sessionResponse,
  withStoredSession,
} from '../../test/mock-api';
import { jsonResponse, renderApp } from '../../test/render';
import { Confetti, ResultFlashOverlay } from '../match/match-fx';
import css from '../../index.css?raw';
import { THEME_LIST } from './themes';
import themesCss from './themes.css?raw';
import { initTheme, previewTheme } from './use-theme';

const settings: SystemSettings = {
  maxActiveRoomsPerHost: 5,
  maxSpectatorsPerRoom: 100,
  reconnectGraceSeconds: 120,
  roomIdleMinutes: 60,
  hostReconnectMinutes: 10,
  imageMaxMb: 5,
  videoMaxMb: 50,
  audioMaxMb: 50,
  reactions: ['👍'],
  theme: 'default',
};

const publicSettings = (theme?: string) =>
  jsonResponse({
    reactions: ['👍'],
    mediaMaxBytes: { image: 1, video: 1, audio: 1 },
    ...(theme ? { theme } : {}),
  });

const activeTheme = () => document.documentElement.dataset.theme;

beforeEach(() => localStorage.clear());
afterEach(() => {
  previewTheme(null);
  delete document.documentElement.dataset.theme;
});

describe('Theme giao diện (DL-061)', () => {
  it.each([
    'christmas',
    'tet',
    'pirate',
    'ninja',
    'trungthu',
    'halloween',
    'quockhanh',
    'thongnhat',
    'hungvuong',
  ])('khách thấy theme %s; lần tải sau dùng ngay theme đã nhớ', async (theme) => {
    mockApi({ 'GET /settings/public': () => publicSettings(theme) });
    renderApp('/vao-phong');
    await waitFor(() => expect(activeTheme()).toBe(theme));
    // Trang trí không được lọt vào trình đọc màn hình hay chặn thao tác.
    const backdrop = await screen.findByTestId('theme-backdrop');
    expect(backdrop).toHaveAttribute('aria-hidden', 'true');
    expect(backdrop).toHaveClass('pointer-events-none');

    document.documentElement.dataset.theme = 'default';
    initTheme();
    expect(activeTheme()).toBe(theme);
  });

  it.each([
    ['API cũ chưa có theme', () => publicSettings()],
    ['theme lạ từ API mới hơn', () => publicSettings('khong-co')],
    ['không tải được cấu hình', () => errorResponse(500, 'INTERNAL', 'Lỗi')],
  ])('%s: dùng theme mặc định, không có trang trí', async (_name, handler) => {
    mockApi({ 'GET /settings/public': handler });
    renderApp('/vao-phong');
    await screen.findByRole('heading', { name: 'Vào phòng thi' });
    await waitFor(() => expect(activeTheme()).toBe('default'));
    expect(screen.queryByTestId('theme-backdrop')).not.toBeInTheDocument();
  });

  it('Super Admin xem thử, thôi xem thử rồi áp dụng; chỉ gửi theme', async () => {
    withStoredSession();
    let current = settings;
    const response = () => jsonResponse({ settings: current, defaults: settings, updatedAt: null });
    const { requests } = mockApi({
      'POST /auth/refresh': () =>
        jsonResponse(sessionResponse(makeUser({ systemRole: 'super_admin' }))),
      'GET /settings/public': () => publicSettings(current.theme),
      'GET /admin/settings': response,
      'PATCH /admin/settings': ({ body }) => {
        current = { ...current, ...(body as Partial<SystemSettings>) };
        return response();
      },
    });
    const user = userEvent.setup();
    renderApp('/quan-tri/cau-hinh');
    const picker = await screen.findByRole('region', { name: 'Theme giao diện' });
    const apply = within(picker).getByRole('button', { name: 'Áp dụng cho toàn bộ web' });
    expect(within(picker).getByRole('radio', { name: 'Mặc định' })).toBeChecked();
    expect(apply).toBeDisabled();

    await user.click(within(picker).getByRole('radio', { name: 'Giáng sinh' }));
    expect(activeTheme()).toBe('christmas');
    expect(within(picker).getByText(/Đang xem thử Giáng sinh/)).toBeInTheDocument();
    await user.click(within(picker).getByRole('button', { name: 'Thôi xem thử' }));
    expect(activeTheme()).toBe('default');
    expect(requests.some((r) => r.method === 'PATCH')).toBe(false);

    await user.click(within(picker).getByRole('radio', { name: 'Giáng sinh' }));
    await user.click(apply);
    expect(await within(picker).findByText(/Đã áp dụng theme Giáng sinh/)).toBeInTheDocument();
    expect(requests.filter((r) => r.method === 'PATCH').map((r) => r.body)).toEqual([
      { theme: 'christmas' },
    ]);
    expect(activeTheme()).toBe('christmas');
  });

  it('lưu phần cấu hình còn lại không ghi đè theme', async () => {
    withStoredSession();
    const { requests } = mockApi({
      'POST /auth/refresh': () =>
        jsonResponse(sessionResponse(makeUser({ systemRole: 'super_admin' }))),
      'GET /admin/settings': () => jsonResponse({ settings, defaults: settings, updatedAt: null }),
      'PATCH /admin/settings': () =>
        jsonResponse({ settings, defaults: settings, updatedAt: null }),
    });
    renderApp('/quan-tri/cau-hinh');
    await userEvent.click(await screen.findByRole('button', { name: 'Lưu cấu hình' }));
    await screen.findByText(/Đã lưu cấu hình/);
    const patch = requests.find((r) => r.method === 'PATCH');
    expect(patch?.body).toMatchObject({ maxActiveRoomsPerHost: 5 });
    expect(patch?.body).not.toHaveProperty('theme');
  });

  it('rời trang cấu hình khi đang xem thử thì trở về theme đang dùng', async () => {
    withStoredSession();
    mockApi({
      'POST /auth/refresh': () =>
        jsonResponse(sessionResponse(makeUser({ systemRole: 'super_admin' }))),
      'GET /settings/public': () => publicSettings('default'),
      'GET /admin/settings': () => jsonResponse({ settings, defaults: settings, updatedAt: null }),
    });
    const { router } = renderApp('/quan-tri/cau-hinh');
    await userEvent.click(await screen.findByRole('radio', { name: 'Giáng sinh' }));
    expect(activeTheme()).toBe('christmas');
    await router.navigate('/tai-khoan');
    await waitFor(() => expect(activeTheme()).toBe('default'));
  });
});

describe('Hiệu ứng ăn mừng theo theme', () => {
  const show = (theme: UiTheme, result: 'correct' | 'wrong') => {
    mockApi({ 'GET /settings/public': () => publicSettings(theme) });
    previewTheme(theme);
    const { container } = render(
      <QueryClientProvider client={new QueryClient()}>
        <ResultFlashOverlay flash={{ result, key: 1 }} />
      </QueryClientProvider>,
    );
    return container.textContent;
  };

  it('trả lời đúng thì có quà rơi, trả lời sai thì không', () => {
    expect(show('christmas', 'correct')).toContain('🎁');
    expect(show('christmas', 'wrong')).toBe('');
    expect(show('tet', 'correct')).toContain('🧧');
    expect(show('tet', 'wrong')).toBe('');
    expect(show('pirate', 'correct')).toContain('💎');
    expect(show('pirate', 'wrong')).toBe('');
    expect(show('ninja', 'correct')).toContain('🍁');
    expect(show('ninja', 'wrong')).toBe('');
    expect(show('trungthu', 'correct')).toContain('🥮');
    expect(show('trungthu', 'wrong')).toBe('');
    expect(show('halloween', 'correct')).toContain('🎃');
    expect(show('halloween', 'wrong')).toBe('');
    expect(show('quockhanh', 'correct')).toContain('🕊️');
    expect(show('quockhanh', 'wrong')).toBe('');
    expect(show('thongnhat', 'correct')).toContain('👷');
    expect(show('thongnhat', 'wrong')).toBe('');
    expect(show('hungvuong', 'correct')).toContain('🐘');
    expect(show('hungvuong', 'wrong')).toBe('');
  });

  it('theme mặc định giữ nguyên: chỉ viền sáng và pháo giấy màu', () => {
    expect(show('default', 'correct')).toBe('');
    const { container } = render(
      <QueryClientProvider client={new QueryClient()}>
        <Confetti />
      </QueryClientProvider>,
    );
    expect(container.querySelectorAll('.animate-confetti')).toHaveLength(60);
    expect(container.textContent).toBe('');
  });
});

describe('Màu của theme đủ tương phản', () => {
  const tokens = (block: string) => {
    const found: Record<string, string> = {};
    for (const [, name = '', hex = ''] of block.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{6})/g)) {
      found[name] = hex;
    }
    return found;
  };
  const base = tokens(css);
  const luminance = (hex: string) => {
    const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a: string, b: string) => {
    const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (light + 0.05) / (dark + 0.05);
  };

  it.each(THEME_LIST)('$label', ({ id, colors }) => {
    const block = themesCss.split(`[data-theme='${id}'] {`)[1]?.split('}')[0] ?? '';
    if (id !== 'default') expect(block).not.toBe('');
    const t: Record<string, string> = { ...base, ...tokens(block) };
    const color = (name: string) => t[name] ?? name;
    const white = '#ffffff';
    // [chữ, nền]: đều là cặp đang dùng trên giao diện.
    const pairs = [
      ...['900', '800', '700', '750', 'active', 'selected'].map((s) => [white, `stage-${s}`]),
      ...['900', '800'].flatMap((s) => [
        ['stage-200', `stage-${s}`],
        ['accent-400', `stage-${s}`],
      ]),
      ['accent-400', 'stage-selected'],
      ['stage-900', 'accent-400'],
      ['stage-900', 'accent-500'],
      [white, 'brand-600'],
      [white, 'brand-700'],
      ['brand-600', 'canvas'],
      ['brand-700', 'brand-50'],
      ['brand-700', 'brand-100'],
      ['#475569', 'canvas'],
      [white, 'correct-900'],
      ['#86efac', 'correct-900'],
      [white, 'wrong-900'],
      ['#fdba74', 'stage-800'],
      ['#fca5a5', 'stage-800'],
    ] as const;
    const weak = pairs
      .map(([fg, bg]) => [`${fg} / ${bg}`, contrast(color(fg), color(bg))] as const)
      .filter(([, ratio]) => ratio < 4.5);
    expect(weak).toEqual([]);

    // Hình xem trước dùng đúng màu của theme.
    expect(colors).toEqual({
      stage: t['stage-900'],
      panel: t['stage-800'],
      accent: t['accent-400'],
      brand: t['brand-600'],
    });
  });
});
