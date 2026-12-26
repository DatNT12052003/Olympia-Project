import { expect, test } from '@playwright/test';

// Font tải từ Google: không để mạng chậm làm trang quá giờ.
test.beforeEach(({ page }) => page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort()));

// E2E ở P0 chỉ kiểm tra frontend; API được giả lập qua page.route.
// Từ P1 sẽ chạy cùng backend thật.

test('trang chủ hiển thị tiêu đề và trạng thái hệ thống', async ({ page }) => {
  await page.route('**/api/health/ready', (route) =>
    route.fulfill({ json: { status: 'ok', checks: { database: 'up', redis: 'up' } } }),
  );

  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: 'Olympia Online' })).toBeVisible();
  await expect(page.getByText('Hệ thống hoạt động bình thường.')).toBeVisible();
});

test('trang chủ không bị tràn ngang', async ({ page }) => {
  await page.route('**/api/health/ready', (route) =>
    route.fulfill({ json: { status: 'ok', checks: {} } }),
  );

  await page.goto('/');

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('đường dẫn không tồn tại hiển thị trang 404', async ({ page }) => {
  await page.route('**/api/health/ready', (route) =>
    route.fulfill({ json: { status: 'ok', checks: {} } }),
  );

  await page.goto('/khong-ton-tai');

  await expect(page.getByRole('heading', { name: 'Không tìm thấy trang' })).toBeVisible();
});

test('header nằm đúng một chỗ ở mọi trang của khách (DL-060)', async ({ page }) => {
  await page.route('**/api/**', (route) => route.fulfill({ json: { items: [] } }));

  const boxes = [];
  for (const path of ['/', '/dang-nhap', '/quen-mat-khau', '/vao-phong']) {
    await page.goto(path);
    const header = page.getByRole('banner').first();
    await expect(header).toBeVisible();
    boxes.push({
      header: await header.boundingBox(),
      logo: await header.getByRole('link', { name: 'Olympia Online – trang chủ' }).boundingBox(),
    });
  }

  for (const box of boxes.slice(1)) {
    expect(box.header).toEqual(boxes[0]?.header);
    expect(box.logo?.x).toBe(boxes[0]?.logo?.x);
    expect(box.logo?.y).toBe(boxes[0]?.logo?.y);
  }
});

for (const theme of [
  'christmas',
  'tet',
  'pirate',
  'ninja',
  'trungthu',
  'halloween',
  'quockhanh',
  'thongnhat',
  'hungvuong',
])
  test(`theme ${theme}: đổi màu, không tràn ngang, không chặn thao tác (DL-061)`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.route('**/api/**', (route) => route.fulfill({ json: { items: [] } }));
    await page.route('**/api/settings/public', (route) =>
      route.fulfill({
        json: {
          reactions: ['👍'],
          mediaMaxBytes: { image: 1, video: 1, audio: 1 },
          theme,
        },
      }),
    );

    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await page.getByRole('link', { name: 'Vào phòng bằng mã' }).click();

    const backdrop = page.getByTestId('theme-backdrop');
    await expect(backdrop).toBeVisible();
    const code = page.getByRole('textbox', { name: 'Mã phòng' });
    // Chưa đủ 6 ký tự nên trang chưa tra mã, các nút đứng yên khi bấm.
    await code.fill('ABC23');
    await expect(code).toHaveValue('ABC23');
    await page.getByRole('link', { name: 'Đăng nhập', exact: true }).last().click();
    await expect(page.getByRole('heading', { name: 'Đăng nhập' })).toBeVisible();

    await page.goto('/vao-phong');
    await expect(backdrop).toBeVisible();
    const { overflow, moving } = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      moving: document.getAnimations().length,
    }));
    expect(overflow).toBeLessThanOrEqual(0);
    // Người bật "giảm chuyển động" thấy trang trí đứng yên.
    expect(moving).toBe(0);
  });
