import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: '320x568', width: 320, height: 568 },
  { name: '360x800', width: 360, height: 800 },
  { name: '390x844', width: 390, height: 844 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
] as const;

test.describe('Fire Wings Tarija landing', () => {
  test('renders home with es-BO, noindex, 3 local native videos without Instagram links in #videos, enlarged emblem, and zero console errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es-BO');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText(/sabor intenso/i);

    await expect(
      page.getByText(/Imagen conceptual|Vista conceptual|Propuesta web|\boficial\b/i),
    ).toHaveCount(0);

    const headerEmblemBox = await page.locator('.site-header .brand-lockup__emblem').boundingBox();
    expect(headerEmblemBox?.width ?? 0).toBeGreaterThanOrEqual(60);

    const whatsappLinks = page.locator('a[href^="https://wa.me/59164301298"]');
    await expect(whatsappLinks.first()).toHaveAttribute('rel', 'noopener noreferrer');
    expect(await whatsappLinks.count()).toBeGreaterThanOrEqual(4);

    const mapsLinks = page.locator('a[href="https://maps.app.goo.gl/HLLxP9nEMmBL1nkA6"]');
    expect(await mapsLinks.count()).toBeGreaterThanOrEqual(2);
    await expect(mapsLinks.first()).toHaveAttribute('rel', 'noopener noreferrer');

    // Verify all 3 local videos render natively inside #videos with zero Instagram links/iframes
    const videoSection = page.locator('#videos');
    await expect(videoSection.locator('iframe')).toHaveCount(0);
    await expect(videoSection.locator('a[href*="instagram.com"]')).toHaveCount(0);
    await expect(videoSection.locator('video')).toHaveCount(3);

    for (const file of [
      '/videos/video-amor-primera-vista.mp4',
      '/videos/video-sabor-intenso.mp4',
      '/videos/video-bandeja-alitas.mp4',
    ]) {
      const video = videoSection.locator(`video[src="${file}"]`);
      await expect(video).toHaveCount(1);
      await expect(video).toHaveAttribute('preload', 'metadata');
      await expect(video).toHaveAttribute('poster', /^\/videos\/poster-/);
      const objectFit = await video.evaluate((el) => getComputedStyle(el).objectFit);
      expect(objectFit).toBe('cover');
      const box = await video.boundingBox();
      expect(box?.height ?? 999).toBeLessThanOrEqual(500);
    }

    // Verify drawn architectural street map renders inside #ubicacion
    const locationMap = page.locator('#ubicacion [data-location-map]');
    await expect(locationMap.locator('svg.location-map__svg')).toBeVisible();
    await expect(
      locationMap.locator('a[href="https://maps.app.goo.gl/HLLxP9nEMmBL1nkA6"]'),
    ).toHaveCount(1);

    // Verify all 5 sauce photos in Sabores de la casa load cleanly
    const sauceImages = page.locator('.flavors-ledger__list img');
    await expect(sauceImages).toHaveCount(5);
    await page.locator('.flavors-ledger').scrollIntoViewIfNeeded();
    for (let i = 0; i < 5; i += 1) {
      await expect
        .poll(async () =>
          sauceImages.nth(i).evaluate((img) => (img as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
    }

    // Verify footer direct channels have icons and no duplicate Google Maps entry
    const footerChannels = page.locator('.site-footer__channel-list li');
    await expect(footerChannels).toHaveCount(3);
    await expect(
      page.locator(
        '.site-footer__channel-list a[href="https://maps.app.goo.gl/HLLxP9nEMmBL1nkA6"]',
      ),
    ).toHaveCount(1);
    await expect(page.locator('.site-footer__icon-badge svg')).toHaveCount(3);

    await expect(page.getByText('Lemon Pepper Picante', { exact: true })).toBeVisible();
    await expect(page.getByText('17:30 a 22:30').first()).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('renders accessible 404 route with link back to home', async ({ page }) => {
    const response = await page.goto('/ruta-inexistente');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('No encontramos esa página');
    await expect(page.getByRole('link', { name: /Ir a la página principal/i })).toHaveAttribute(
      'href',
      '/',
    );
  });

  test('passes WCAG 2.2 AA automated audit via axe-core', async ({ page }) => {
    await page.goto('/');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test('mobile navigation opens, closes on Escape, and restores focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const toggle = page.locator('[data-nav-toggle]');
    const panel = page.locator('[data-nav-panel]');

    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('FAQ native details elements expand and collapse cleanly', async ({ page }) => {
    await page.goto('/');
    const firstSummary = page.locator('.faq-item__summary').first();
    const firstDetails = page.locator('.faq-item').first();

    await expect(firstDetails).not.toHaveAttribute('open', '');
    await firstSummary.click();
    await expect(firstDetails).toHaveAttribute('open', '');
    await firstSummary.click();
    await expect(firstDetails).not.toHaveAttribute('open', '');
  });

  test('keeps all sections visible under prefers-reduced-motion: reduce', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const hiddenReveals = await page
      .locator('[data-reveal]')
      .evaluateAll(
        (nodes) =>
          nodes.filter((el) => Number.parseFloat(getComputedStyle(el).opacity) < 0.95).length,
      );
    expect(hiddenReveals).toBe(0);
  });

  for (const vp of VIEWPORTS) {
    test(`has zero horizontal overflow at ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - document.documentElement.clientWidth;
      });
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe('No-JavaScript graceful fallback', () => {
  test.use({ javaScriptEnabled: false });

  test('keeps navigation links, native video controls, and FAQ accessible without JS', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await expect(page.locator('[data-nav-panel]')).toBeVisible();
    await expect(page.locator('[data-nav-toggle]')).toBeHidden();
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('#videos video[controls]')).toHaveCount(3);

    const firstSummary = page.locator('.faq-item__summary').first();
    await firstSummary.click();
    await expect(page.locator('.faq-item').first()).toHaveAttribute('open', '');
  });
});
