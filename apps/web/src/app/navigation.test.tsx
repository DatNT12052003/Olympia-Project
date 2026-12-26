import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { makeUser, mockApi, sessionResponse, withStoredSession } from '../test/mock-api';
import { jsonResponse, renderApp } from '../test/render';

function signIn(overrides: Parameters<typeof makeUser>[0] = {}) {
  withStoredSession();
  mockApi({
    'POST /auth/refresh': () => jsonResponse(sessionResponse(makeUser(overrides))),
    'GET /health/ready': () => jsonResponse({ status: 'ok', checks: {} }),
  });
}

const menu = () => screen.getByRole('navigation', { name: 'Điều hướng chính' });
const menuLinks = () =>
  within(menu())
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'));

const HOST_LINKS = ['/', '/phong-thi', '/ngan-hang', '/kich-ban', '/lich-su'];
const ADMIN_LINKS = [
  '/quan-tri',
  '/quan-tri/to-chuc',
  '/quan-tri/duyet-noi-dung',
  '/quan-tri/bao-cao',
  '/quan-tri/phong',
];
const SUPER_ADMIN_LINKS = [...ADMIN_LINKS, '/quan-tri/nhat-ky', '/quan-tri/cau-hinh'];

describe('Header và menu bên trái (DL-060)', () => {
  it.each(['/tai-khoan', ...HOST_LINKS])('Host thấy cùng một menu ở trang %s', async (path) => {
    signIn();
    renderApp(path);

    await screen.findByRole('link', { name: 'Trang chủ' });
    expect(menuLinks()).toEqual(HOST_LINKS);
    expect(screen.getByRole('navigation', { name: 'Tài khoản' })).toHaveTextContent('Nguyễn An');
  });

  it('Super Admin chỉ thấy menu quản trị, không có mục tổ chức thi hay vào phòng', async () => {
    signIn({ systemRole: 'super_admin' });
    renderApp('/tai-khoan');

    await screen.findByRole('link', { name: 'Người dùng' });
    expect(menuLinks()).toEqual(SUPER_ADMIN_LINKS);
    expect(screen.queryByRole('link', { name: 'Vào phòng' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Mở lịch sử trận' })).not.toBeInTheDocument();
  });

  it.each([...HOST_LINKS, '/phong-thi/tao', '/kich-ban/moi', '/ngan-hang/cau-hoi/moi'])(
    'Super Admin mở %s thì được đưa về trang quản trị',
    async (path) => {
      signIn({ systemRole: 'super_admin' });
      const { router } = renderApp(path);

      expect(await screen.findByRole('heading', { name: 'Người dùng' })).toBeInTheDocument();
      expect(router.state.location.pathname).toBe('/quan-tri');
    },
  );

  it('Manager thấy cả hai nhóm, trừ Nhật ký và Cấu hình hệ thống', async () => {
    signIn({ systemRole: 'manager' });
    renderApp('/quan-tri');

    await screen.findByRole('link', { name: 'Người dùng' });
    expect(menuLinks()).toEqual([...HOST_LINKS, ...ADMIN_LINKS]);
  });

  it('nút Menu mở danh sách và tự đóng khi sang trang khác', async () => {
    signIn();
    renderApp('/');

    const button = await screen.findByRole('button', { name: 'Menu' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(within(menu()).getByRole('link', { name: 'Lịch sử trận' }));
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('khách chưa đăng nhập thấy thanh trên cùng, không có menu quản lý', async () => {
    mockApi({ 'GET /health/ready': () => jsonResponse({ status: 'ok', checks: {} }) });
    renderApp('/');

    expect(await screen.findByRole('link', { name: 'Đăng nhập' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Điều hướng chính' })).not.toBeInTheDocument();
  });
});
