// Проверка реальной игры (Node.js 22.12+). Из корня: python -m http.server 8000 --bind 127.0.0.1
// В другом терминале: npm install --no-save --package-lock=false puppeteer@26
// Затем: node --test tests/browser/archive-integration.cjs
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { setTimeout: delay } = require('node:timers/promises');
const puppeteer = require('puppeteer');

test('Ответ берегового архива определяет следующую сцену', async t => {
  const browser = await puppeteer.launch();
  t.after(() => browser.close());

  // При начальном доверии 50% шанс обработки равен 60%.
  for (const [roll, scene, width, height] of [
    [1, 's41', 1366, 768], [60, 's41', 390, 844],
    [61, 's42', 1366, 768], [100, 's42', 390, 844]
  ]) {
    await t.test('Ответ ' + roll + ' → ' + scene, async t => {
      const context = await browser.createBrowserContext();
      t.after(() => context.close());
      const page = await context.newPage();
      await page.setViewport({ width, height });
      await page.goto('http://127.0.0.1:8000/index.html?novel=s40&nosave=true');
      await page.waitForFunction(() => document.querySelector('#textBox')?.textContent.includes('Оператор берегового архива'));
      await page.evaluate(() => {
        window.archiveReplies = [];
        window.addEventListener('message', ({ data }) => {
          if (data?.type === 'gameResult') window.archiveReplies.push(data);
        });
      });

      const choices = '#choices button.choiceBtn';
      for (let i = 0; i < 20 && !await page.$(choices); i++) {
        await delay(450); // Защита от двойного нажатия в диалоге.
        await page.focus('#dialog');
        await page.keyboard.press('Enter');
      }
      const buttons = await page.$$(choices);
      const labels = await Promise.all(buttons.map(b => b.evaluate(el => el.textContent.trim())));
      const operator = labels.indexOf('Запросить подтверждение через оператора');
      assert.notEqual(operator, -1, 'Нет запроса через оператора');
      await buttons[operator].click();

      const archive = await page.waitForFrame(f => new URL(f.url() || 'about:blank').pathname.endsWith('/uplink.html'));
      await archive.waitForSelector('#send:not(:disabled)', { visible: true });
      // Подменяем только случайное число в загруженной мини-игре, не сообщения и не результат.
      await archive.evaluate(n => { crypto.getRandomValues = a => a.fill(n - 1); }, roll);
      await archive.click('#send');
      await archive.waitForSelector('#back:not([hidden])', { visible: true });
      assert.equal(await archive.$eval('#progress', el => el.value), 100);
      assert.equal(await page.evaluate(() => window.archiveReplies.length), 0, 'Ответ ушёл до возврата');
      await archive.click('#back');

      const lines = { s41: 'Оператор успевает вернуть пакет', s42: 'У двери в приёмную Ника задерживает Илью' };
      await page.waitForFunction(prefixes => prefixes.some(p => document.querySelector('#textBox')?.textContent.includes(p)), {}, Object.values(lines));
      const dialog = await page.$eval('#textBox', el => el.textContent);
      assert.ok(dialog.includes(lines[scene]), 'Неверная ветка при результате ' + roll + ': ' + dialog);
      const { replies, keys } = await page.evaluate(() => ({
        replies: window.archiveReplies, keys: Object.keys(localStorage)
      }));
      assert.equal(replies.length, 1, 'Нужен ровно один результат');
      const [reply] = replies;
      assert.deepEqual([reply.protocolVersion, reply.gameId, reply.result], [2, 'uplink', roll]);
      assert.ok(reply.sessionId, 'Нет идентификатора сессии');
      assert.deepEqual(keys, [], 'Прохождение с nosave записало данные');
    });
  }
});
