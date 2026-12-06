import { test, expect } from '@playwright/test';

// Desktop project runs at 1440x900; phone projects (Android/iPhone) at 390x844
const viewportFor = (project) => (project === 'desktop' ? { width: 1440, height: 900 } : { width: 390, height: 844 });

/** Page time is controlled by the test so every beat is captured exactly. */
async function openPausedAtLoad(page) {
  await page.clock.install({ time: new Date('2027-01-01T08:00:00') });
  await page.clock.pauseAt(new Date('2027-01-01T08:00:01'));
  await page.goto('/'); // resolves on the load event, which starts the fade-up
}

test.describe('curtain opening', () => {
  test('waits closed with the PH medallion, opens on touch, reveals the homepage', async ({ page }, testInfo) => {
    test.setTimeout(60_000); // five full-page screenshots; slower when WebKit runs alongside
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.setViewportSize(viewportFor(testInfo.project.name));
    await openPausedAtLoad(page);

    const curtains = page.getByTestId('curtain-opening');
    const medallion = page.getByRole('button', { name: 'Open the wedding invitation' });
    await expect(curtains).toBeAttached();
    // The homepage is already rendered behind the curtains from the start
    await expect(page.locator('#hero')).toBeAttached();

    const shot = async (name) => {
      const path = testInfo.outputPath(`${testInfo.project.name}-${name}.png`);
      await page.screenshot({ path, scale: 'css' });
      await testInfo.attach(name, { path, contentType: 'image/png' });
    };

    // Closed, waiting: medallion centred on the curtains; nothing opens by itself
    await page.clock.runFor(2000);
    await expect(medallion).toBeVisible();
    const box = await medallion.boundingBox();
    const vp = page.viewportSize();
    expect(Math.abs(box.x + box.width / 2 - vp.width / 2)).toBeLessThan(4);
    expect(Math.abs(box.y + box.height / 2 - vp.height / 2)).toBeLessThan(4);
    await shot('1-closed-medallion');

    await page.clock.runFor(8000);
    await expect(curtains).toBeAttached();
    await expect(curtains).not.toHaveClass(/is-opening/);
    await expect(curtains).toHaveCSS('pointer-events', 'auto');

    // Touch the medallion -> curtains part, clicks pass through to the homepage
    await medallion.click({ force: true });
    await page.clock.runFor(800);
    await expect(curtains).toHaveClass(/is-opening/);
    await expect(curtains).toHaveCSS('pointer-events', 'none');
    await shot('2-opening');

    // Curtains done ~2.75s after the touch: overlay removed
    await page.clock.runFor(2000);
    await expect(curtains).toHaveCount(0);
    await shot('3-curtain-end');

    // Camera push: the homepage content travels forward from slightly smaller...
    const mainScale = () =>
      page.evaluate(() => {
        const t = getComputedStyle(document.getElementById('mainWebsite')).transform;
        return t === 'none' ? 1 : new DOMMatrix(t).a;
      });
    await page.clock.runFor(600);
    const midScale = await mainScale();
    expect(midScale).toBeGreaterThan(0.92);
    expect(midScale).toBeLessThan(1);
    await shot('4-zoom-mid');

    // ...and settles at its natural size, with the transform fully cleared
    await page.clock.runFor(1200);
    await expect(page.locator('#mainWebsite')).toHaveCSS('transform', 'none');
    await page.clock.resume();
    await shot('5-final');

    // Homepage usable: no scroll lock, no horizontal overflow, scrolls normally
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.getByRole('heading', { level: 1, name: /Prithvi Raj weds Harshini/i })).toBeVisible();

    // Fixed music player back in its bottom-right corner
    const dock = await page.locator('.floating-music-dock').boundingBox();
    const vp2 = page.viewportSize();
    expect(vp2.width - (dock.x + dock.width)).toBeLessThan(40);
    expect(vp2.height - (dock.y + dock.height)).toBeLessThan(40);

    // (mobile WebKit has no mouse wheel; scroll by script there)
    if (testInfo.project.name === 'iphone') await page.evaluate(() => window.scrollBy(0, 900));
    else await page.mouse.wheel(0, 900);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

    expect(errors).toEqual([]);
  });

  test('touching anywhere on the curtains opens them too', async ({ page }) => {
    await openPausedAtLoad(page);
    await page.clock.runFor(1500);
    await page.mouse.click(60, 300); // far from the medallion
    await page.clock.runFor(3200);
    await expect(page.getByTestId('curtain-opening')).toHaveCount(0);
  });

  test('keyboard: Enter on the medallion opens the curtains', async ({ page }) => {
    await openPausedAtLoad(page);
    await page.clock.runFor(1500);
    await page.getByRole('button', { name: 'Open the wedding invitation' }).press('Enter');
    await page.clock.runFor(3200);
    await expect(page.getByTestId('curtain-opening')).toHaveCount(0);
  });

  test('existing homepage features still work after the curtains', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open the wedding invitation' }).click({ force: true });
    await expect(page.getByTestId('curtain-opening')).toHaveCount(0, { timeout: 10000 });

    await expect(page.getByRole('timer', { name: /Live countdown/i })).toBeAttached();
    for (const id of ['#countdown', '#families', '#events']) {
      await expect(page.locator(id)).toBeAttached();
    }
    // The bride-side invitation has no background music
    await expect(page.getByRole('complementary', { name: 'Music Control' })).toHaveCount(0);

    // The bride-side invitation has no RSVP section
    await expect(page.locator('#rsvp')).toHaveCount(0);
  });

  test('every refresh starts with the curtains fully closed again', async ({ page }) => {
    const medallion = page.getByRole('button', { name: 'Open the wedding invitation' });
    const curtains = page.getByTestId('curtain-opening');

    // First visit: open the curtains all the way into the site
    await page.goto('/');
    await medallion.click({ force: true });
    await expect(curtains).toHaveCount(0, { timeout: 10000 });

    // Refresh (twice): closed curtains every time, homepage hidden behind them
    for (let i = 0; i < 2; i++) {
      await page.reload();
      await expect(curtains).toBeAttached();
      await expect(curtains).not.toHaveClass(/is-opening/);
      await expect(curtains).toHaveCSS('pointer-events', 'auto');
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
    }
    // ...and they still open normally
    await medallion.click({ force: true });
    await expect(curtains).toHaveCount(0, { timeout: 10000 });
  });

  test('no flash: the page paints warm-dark before the curtains fade up', async ({ page }) => {
    await page.goto('/');
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe('rgb(18, 10, 6)');
  });

  test('the homepage backdrop artwork stays visible after the curtains open', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open the wedding invitation' }).click({ force: true });
    await expect(page.getByTestId('curtain-opening')).toHaveCount(0, { timeout: 10000 });
    // The fixed backdrop (z-index -10) must not be covered by a page background:
    // the topmost element at a bare spot of the hero is the backdrop layer, not <body>/<html>
    const topEl = await page.evaluate(() => {
      const el = document.elementFromPoint(8, Math.round(window.innerHeight * 0.55));
      return el ? el.className || el.tagName : null;
    });
    expect(String(topEl)).not.toMatch(/^(BODY|HTML)$/);
    const html = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
    expect(html).toBe('rgba(0, 0, 0, 0)');
  });

  test('reduced motion: no curtains, homepage shown immediately', async ({ browser }, testInfo) => {
    const context = await browser.newContext({ reducedMotion: 'reduce', viewport: viewportFor(testInfo.project.name) });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('#hero')).toBeAttached();
    await expect(page.getByTestId('curtain-opening')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1, name: /Prithvi Raj weds Harshini/i })).toBeVisible();
    await context.close();
  });
});
