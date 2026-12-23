// SK-208 phần B: một "bé" đi trọn luồng, chỉ bằng bàn phím (`keys`) hoặc bằng chuột (`click`).
// Ở chế độ bàn phím mỗi điểm dừng Tab được kiểm: thấy trong màn, không bị che, có vòng focus.
import { expect, type Locator, type Page } from '@playwright/test';
import type { Sample } from '../204/helpers.ts';

export type Mode = 'keys' | 'click';
const PAUSE = 450;

export class Child {
  stops = 0;
  presses = 0;
  longest = { n: 0, what: '' };
  /** Focus without a ring, hidden, covered. */
  unseen = new Map<string, string>();
  /** After a step, a page or a route changed, the focus was on the page itself. */
  dropped: string[] = [];
  kept = 0;
  private shot = 0;
  readonly page: Page;
  readonly mode: Mode;
  private out: string;
  constructor(page: Page, mode: Mode, out: string) {
    this.page = page;
    this.mode = mode;
    this.out = out;
  }

  async check() {
    const found = await this.page.evaluate(async () => {
      const e = document.activeElement as HTMLElement | null;
      if (!e || e === document.body) return null;
      await new Promise((r) => setTimeout(r, 30));
      const r = e.getBoundingClientRect();
      const x = Math.min(Math.max(r.left + r.width / 2, 1), innerWidth - 1);
      const y = Math.min(Math.max(r.top + r.height / 2, 1), innerHeight - 1);
      const hit = document.elementFromPoint(x, y);
      const ringed = [e, e.parentElement!, ...e.querySelectorAll<HTMLElement>('*')].some((n) => {
        const c = getComputedStyle(n);
        return (c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) >= 2) || /0px 0px 0px [37]px/.test(c.boxShadow);
      });
      const why = [
        r.width === 0 || r.height === 0 ? 'không có kích thước' : '',
        r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth ? 'ngoài màn hình' : '',
        hit && !e.contains(hit) && !hit.contains(e) ? `bị che bởi <${hit.tagName.toLowerCase()} ${hit.className}>` : '',
        ringed ? '' : 'không thấy vòng focus',
      ].filter(Boolean).join(', ');
      const name = `${e.tagName.toLowerCase()}${e.dataset.testid ? `[${e.dataset.testid}]` : ''}.${String(e.className).split(' ')[0]} "${(e.getAttribute('aria-label') ?? e.textContent ?? '').trim().slice(0, 30)}"`;
      return { why, name, kind: `${e.tagName}|${String(e.className)}|${e.dataset.testid ?? ''}` };
    });
    if (!found) return;
    this.stops++;
    if (found.why && !this.unseen.has(found.kind)) {
      this.unseen.set(found.kind, `${found.name}: ${found.why} @ ${await this.where()}`);
      await this.page.screenshot({ path: `${this.out}/unseen-${++this.shot}.png` });
    }
  }

  async where() {
    const url = new URL(this.page.url());
    const step = this.page.getByTestId('lesson-step');
    return `${url.pathname}${(await step.count()) ? ` ${await step.getAttribute('data-step')}` : ''}`;
  }

  /** Tab (never a click) until the focus is on `target`: a selector, or one of these elements. */
  async tabTo(target: string | Locator, what = String(target)) {
    const there = () => typeof target === 'string'
      ? this.page.evaluate((s) => !!document.activeElement?.matches(s), target)
      : target.first().evaluate((e) => e === document.activeElement, undefined, { timeout: 10_000 });
    const seen: string[] = [];
    for (let n = 0; n <= 160; n++) {
      if (await there()) {
        if (n > this.longest.n) this.longest = { n, what: `${what} @ ${await this.where()}` };
        return;
      }
      await this.page.keyboard.press('Tab');
      this.presses++;
      await this.check();
      seen.push(await this.page.evaluate(() => (document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent ?? '').trim().slice(0, 20)));
    }
    throw new Error(`Tab không tới được ${what} @ ${await this.where()}; đã qua: ${[...new Set(seen)].join(' / ')}`);
  }

  async press(target: string | Locator, key: 'Enter' | 'Space' = 'Enter') {
    await this.page.waitForTimeout(PAUSE);
    if (this.mode === 'click') {
      await (typeof target === 'string' ? this.page.locator(target).first() : target.first()).click();
      return;
    }
    await this.tabTo(target);
    await this.page.keyboard.press(key);
  }

  /** A choice in a group with one Tab stop: Tab to the group, then the arrows. */
  async choose(group: string, wanted: string, key: 'Enter' | 'Space' | null = 'Enter') {
    await this.page.waitForTimeout(PAUSE);
    if (this.mode === 'click') return this.page.locator(wanted).first().click();
    await this.tabTo(`${group}, ${wanted}`, wanted);
    const there = () => this.page.evaluate((s) => !!(document.activeElement?.matches(s) || document.activeElement?.querySelector(s)), wanted);
    for (let n = 0; n < 12 && !(await there()); n++) {
      await this.page.keyboard.press('ArrowRight');
      this.presses++;
      await this.check();
    }
    if (!(await there())) throw new Error(`mũi tên không tới được ${wanted} @ ${await this.where()}`);
    if (key) await this.page.keyboard.press(key);
  }

  /** Call once the next screen is up. */
  async landed(label: string) {
    if (this.mode === 'click') return;
    await this.page.waitForTimeout(900);
    const at = await this.page.evaluate(() => {
      const e = document.activeElement;
      return !e || e === document.body ? null : e.tagName;
    });
    if (at === null) this.dropped.push(label);
    else {
      this.kept++;
      await this.check();
    }
  }

  /* ------------------------------------------------------------------ the flow */

  async welcome(name: string, grade: number) {
    const page = this.page;
    await page.goto('/');
    await expect(page).toHaveURL(/\/welcome\//);
    const radios = page.getByRole('radio');
    await expect(radios.first()).toBeVisible();
    if (this.mode === 'keys') {
      // Mũi tên đổi lựa chọn trong nhóm, Shift+Tab quay lại đúng chỗ.
      await this.tabTo('[role=radio]');
      await page.keyboard.press('ArrowDown');
      await expect(radios.nth(1)).toHaveAttribute('aria-checked', 'true');
      await page.keyboard.press('ArrowUp');
      await expect(radios.nth(0)).toHaveAttribute('aria-checked', 'true');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Shift+Tab');
      await expect(radios.nth(0)).toBeFocused();
    }
    await this.press(page.getByRole('button', { name: 'Tiếp', exact: true }));
    await expect(page.getByLabel('Tên gọi của bé')).toBeVisible();
    await this.landed('welcome bước 1 → bước 2');
    if (this.mode === 'keys') {
      await this.tabTo('#child-name');
      await page.keyboard.type(name);
      await this.tabTo('[role=radiogroup][aria-labelledby=avatar-label] [role=radio]');
      for (let i = 0; i < 8 && (await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))) !== 'Ếch'; i++) await page.keyboard.press('ArrowRight');
      await expect(page.getByRole('radio', { name: 'Ếch' })).toHaveAttribute('aria-checked', 'true');
      const wanted = page.getByRole('radio', { name: `Lớp ${grade}`, exact: true });
      await this.tabTo('[role=radiogroup]:not([aria-labelledby=avatar-label]) [role=radio]', `Lớp ${grade}`);
      for (let i = 0; i < 6 && !(await wanted.evaluate((e) => e === document.activeElement)); i++) await page.keyboard.press('ArrowRight');
      await page.keyboard.press('Space');
      await expect(wanted).toHaveAttribute('aria-checked', 'true');
    } else {
      await page.getByLabel('Tên gọi của bé').fill(name);
      await page.getByRole('radio', { name: 'Ếch' }).click();
      await page.getByRole('radio', { name: `Lớp ${grade}`, exact: true }).click();
    }
    await this.press(page.getByRole('button', { name: 'Bắt đầu hành trình' }));
    await expect(page).toHaveURL(/\/home\//);
    await expect(page.locator('[data-topic]').first()).toBeVisible();
    await this.landed('welcome → home');
  }

  async openLesson(topic: string, number: number) {
    const page = this.page;
    await this.press(`[data-topic="${topic}"]`);
    await expect(page).toHaveURL(/\/topic\//);
    await expect(page.locator(`[data-lesson="${number}"]`)).toBeVisible();
    await this.landed('home → topic');
    await this.press(`[data-lesson="${number}"]`);
    const start = page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson/ });
    await expect(page.getByTestId('lesson-step').or(page.getByTestId('lesson-start'))).toBeVisible();
    if (await start.count()) {
      await this.landed('topic → màn bắt đầu bài');
      await this.press(start);
      await expect(page.getByTestId('lesson-step')).toBeVisible();
    }
    await this.landed('vào bước đầu');
  }

  step = () => this.page.getByTestId('lesson-step').getAttribute('data-step');

  /** Every step up to the reward; returns the steps seen. */
  async walk(sample: Sample) {
    const seen: string[] = [];
    for (let guard = 0; guard < 90; guard++) {
      const step = (await this.step())!;
      if (seen.at(-1) !== step) {
        if (seen.length) await this.landed(`${seen.at(-1)} → ${step}`);
        seen.push(step);
      }
      await this.page.waitForTimeout(250);
      if (step === 'reward') return seen;
      const name = step.split(':')[0]!;
      if (name === 'warmup' || name === 'quiz') await this.question(sample, name, seen.length);
      else if (name === 'learn') await this.learn();
      else if (name === 'play') await this.play(sample);
      else if (name === 'experiment') await this.experiment(sample);
      else if (name === 'open_response') await this.openResponse();
      else if (name === 'recap') {
        await expect(this.page.getByTestId('recap')).toBeVisible();
        await this.press('[data-testid="lesson-next"]');
        await this.page.waitForTimeout(PAUSE);
      } else throw new Error(`bước lạ ${step}`);
    }
    throw new Error(`bài không kết thúc: ${seen.join(' > ')}`);
  }

  private async goOn(label?: string) {
    const next = this.page.getByTestId('lesson-next');
    await expect(next).not.toHaveAttribute('aria-disabled', 'true', { timeout: 120_000 });
    await this.press('[data-testid="lesson-next"]');
    if (label) await this.landed(label);
  }

  async learn() {
    const page = this.page;
    const scene = page.locator('[data-page="scene"]');
    if ((await scene.count()) && (await page.locator('[data-scene="predict"]').count())) {
      await this.press('[data-page="scene"] [data-option]');
      await this.landed('đoán cảnh → cảnh chạy');
      if (this.mode === 'keys') {
        const slider = page.getByRole('slider');
        await this.tabTo('input[type=range]', 'thanh kéo cảnh');
        const at = () => page.getByTestId('scene-count').innerText();
        await page.keyboard.press('Home');
        await expect.poll(at).toContain('1/');
        await page.keyboard.press('ArrowRight');
        await expect.poll(at).toContain('2/');
        await page.keyboard.press('ArrowLeft');
        await expect.poll(at).toContain('1/');
        await expect(slider).toHaveAttribute('aria-valuetext', /\S/);
        await page.keyboard.press('End');
      }
      await expect(page.locator('[data-scene="done"]')).toHaveCount(1, { timeout: 120_000 });
    }
    // A bold word of Đọc opens its slip; Escape closes it and the focus comes back to the word.
    const term = page.getByTestId('read-text').locator('[data-term]');
    if (this.mode === 'keys' && (await term.count())) {
      await this.press(term);
      await expect(page.getByTestId('read-slip')).toBeVisible();
      await this.landed('mở phiếu nghĩa từ');
      await page.keyboard.press('Escape');
      await expect(page.getByTestId('read-slip')).toBeHidden();
      await expect(term.first(), 'focus về lại từ sau khi đóng phiếu').toBeFocused();
    }
    // What the page says before the turn (Học and Đọc name their pages differently).
    const sign = () => page.evaluate(() => `${document.querySelector('[data-testid="lesson-page"]')?.getAttribute('aria-label') ?? ''}|${document.querySelector('[data-testid="lesson-step"]')?.textContent?.slice(0, 200)}`);
    const before = await sign();
    await this.goOn();
    await expect.poll(async () => (await this.step()) !== 'learn' || (await sign()) !== before).toBe(true);
    if ((await this.step()) === 'learn') await this.landed(`lật trang Học/Đọc (từ "${before.split('|')[1]!.slice(0, 40)}")`);
  }

  private async question(sample: Sample, phase: 'warmup' | 'quiz', nth: number) {
    const page = this.page;
    const q = page.getByTestId('question');
    await expect(q).toBeVisible();
    await expect(q).not.toHaveAttribute('data-settling');
    const key = (await q.getAttribute('data-key'))!;
    const n = sample.lesson[phase].findIndex((x: any) => x.key === key);
    const item = sample.lesson[phase][n] as any;
    const root = '[data-testid=question]';
    const choice = (k: string) => `${root} [data-option="${k}"]`;
    const group = `${root} [data-choice]:not([aria-disabled="true"])`;
    const status = () => q.getAttribute('data-status');
    const answer = async (right: boolean) => {
      if (item.format === 'true_false') await this.choose(group, choice(String(right ? item.answer : !item.answer)));
      else if (item.format === 'single_choice' || item.format === 'picture_bar_chart') {
        await this.choose(group, choice(item.options.find((o: any) => o.correct === right).key));
      } else if (item.format === 'multi_choice') {
        for (const o of item.options.filter((o: any) => o.correct)) await this.choose(group, choice(o.key), 'Space');
        await this.press(`${root} [data-testid="question-check"]`);
      } else if (item.format === 'fill_blank_bank') {
        for (const k of item.answers) await this.choose(group, choice(k));
      } else if (item.format === 'order_sequence') {
        for (const k of item.answer) await this.choose(group, choice(k));
      } else if (item.format === 'arrange_board') {
        for (const slot of item.slots.filter((s: any) => !item.fixed?.includes(s.key))) {
          await this.press(`${root} button[data-card="${slot.answer}"]`);
          await this.press(`${root} [data-testid="slot-${slot.key}"]`);
        }
        await this.press(`${root} [data-testid="arrange-check"]`);
      }
    };
    if ((await status()) !== 'done') {
      // Câu quiz thứ hai sai một lần trước (không cho dạng ráp): focus ở đâu khi làm lại?
      if (phase === 'quiz' && n === 1 && (item.format === 'single_choice' || item.format === 'picture_bar_chart')) {
        await answer(false);
        await expect(q).toHaveAttribute('data-status', 'retry');
        await this.landed(`${phase}:${n} trả lời sai → làm lại`);
      }
      await answer(true);
    }
    await expect(q).toHaveAttribute('data-status', 'done');
    await this.landed(`${phase}:${n} ${item.format} → kết quả`);
    await this.press('[data-testid="lesson-next"]');
    await expect(page.locator(`[data-testid="question"][data-key="${key}"]`)).toHaveCount(0);
  }

  private async play(sample: Sample) {
    const page = this.page;
    const block = [sample.lesson.play].flat().find((b: any) => b?.type === 'sort_into_groups' || b?.type === 'arrange_board') as any;
    const play = page.getByTestId('play');
    await expect(play).toBeVisible();
    const card = (k: string) => `[data-testid="lesson-step"] button[data-card="${k}"]`;
    for (let guard = 0; guard < 40 && !(await play.getAttribute('data-done')); guard++) {
      await page.waitForTimeout(PAUSE);
      if (block.type === 'sort_into_groups') {
        const one = (await play.getAttribute('data-play')) === 'one-basket';
        const open = one ? await page.getByTestId('basket-open').getAttribute('data-group') : null;
        let target: any;
        for (const item of block.items) {
          if ((!one || item.group === open) && (await page.locator(card(item.key)).count())) { target = item; break; }
        }
        if (!target) { await page.waitForTimeout(1000); continue; }
        await this.press(card(target.key));
        if (!one) {
          await page.waitForTimeout(PAUSE);
          await this.press(`[data-testid="zoom-basket"][data-group="${target.group}"]`);
        }
        await expect(page.locator(card(target.key))).toHaveCount(0);
      } else {
        const explorer = sample.age === 'explorer';
        let filled = false;
        for (const slot of block.slots) {
          const at = page.getByTestId(`slot-${slot.key}`);
          if (await at.getAttribute('data-card-in')) continue;
          await this.press(card(slot.answer));
          if (!explorer) await this.press(`[data-testid="slot-${slot.key}"]`);
          await expect(at).toHaveAttribute('data-card-in', slot.answer);
          filled = true;
          break;
        }
        if (!filled && !explorer) await this.press('[data-testid="arrange-check"]');
      }
    }
    await expect(play).toHaveAttribute('data-done', 'true');
    await this.landed('chơi xong');
    await this.goOn();
    await expect.poll(this.step).not.toBe('play');
  }

  private async experiment(sample: Sample) {
    const page = this.page;
    const e = sample.lesson.experiment as any;
    const option = '[data-testid="lesson-step"] [data-option]';
    const pick = async () => {
      if (this.mode === 'click') return this.press(option);
      await this.press(option);
    };
    await this.press('[data-testid="experiment-adult"]', 'Space');
    await this.goOn('thí nghiệm: chuẩn bị → dự đoán');
    await pick();
    await this.goOn('thí nghiệm: dự đoán → làm');
    for (const [i] of e.steps.entries()) {
      await expect(page.getByTestId(`experiment-step-${i + 1}`)).toBeVisible();
      await this.goOn(`thí nghiệm: làm ${i + 1} → tiếp`);
    }
    await pick();
    await expect(page.getByTestId('experiment-explain')).toBeVisible();
    await this.landed('thí nghiệm: quan sát → giải thích');
    await this.goOn();
    await expect.poll(this.step).not.toBe('experiment');
  }

  private async openResponse() {
    await this.press('[data-testid="lesson-next"]');
    await expect(this.page.getByTestId('open-sample')).toBeVisible();
    await this.landed('câu hỏi mở → câu trả lời mẫu');
    await this.press(this.page.getByRole('checkbox'), 'Space');
    await this.goOn();
    await expect.poll(this.step).not.toBe('open_response');
  }
}
