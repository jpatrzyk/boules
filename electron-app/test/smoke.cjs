const assert = require('node:assert/strict');
const path = require('node:path');
const { app, BrowserWindow } = require('electron');

app.setPath('userData', process.argv[2]);

const timeout = setTimeout(() => {
  console.error('Production renderer smoke test timed out');
  app.exit(1);
}, 30000);

app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false });
  const errors = [];
  win.webContents.on('console-message', (details) => {
    if (details.level === 'error') errors.push(details.message);
  });
  win.webContents.on('did-fail-load', (_event, code, description) => {
    errors.push(`Load failed (${code}): ${description}`);
  });

  try {
    await win.loadFile(path.resolve(__dirname, '../../react-app/build/index.html'));
    const result = await win.webContents.executeJavaScript(`(async () => {
      const waitFor = async (check) => {
        for (let attempt = 0; attempt < 100; attempt++) {
          if (check()) return;
          await new Promise(resolve => setTimeout(resolve, 50));
        }
        throw new Error('Renderer did not reach expected state');
      };
      const click = (selector) => {
        const element = document.querySelector(selector);
        if (!element) throw new Error('Missing element: ' + selector);
        element.click();
      };
      const chooseLanguage = (language) => {
        const button = [...document.querySelectorAll('.LocaleChooser button')]
          .find(element => element.textContent === language);
        if (!button) throw new Error('Missing language button: ' + language);
        button.click();
      };
      await waitFor(() => document.querySelectorAll('.BoardCell').length === 81);
      chooseLanguage('EN');
      await waitFor(() => document.querySelector('h1')?.textContent === 'Boules');
      click('nav button[title="Settings"]');
      await waitFor(() => document.querySelector('.Modal:not(.Modal--hidden) .OptionsModal'));
      const summary = document.querySelector('.OptionsModal').textContent;
      if (!summary.includes('5-cell-long') || summary.includes('{{')) {
        throw new Error('Translation interpolation failed: ' + summary);
      }
      click('.OptionsModal-buttons button[title="Cancel"]');
      await waitFor(() => !document.querySelector('.Modal:not(.Modal--hidden) .OptionsModal'));
      chooseLanguage('PL');
      await waitFor(() => document.querySelector('h1')?.textContent === 'Kulki');
      return { cells: document.querySelectorAll('.BoardCell').length, languageSwitch: true };
    })()`);
    assert.equal(result.cells, 81);
    assert.equal(result.languageSwitch, true);
    assert.deepEqual(errors, []);
    console.log(
      'Production renderer smoke test passed: board, settings portal, translations, language switching',
    );
    clearTimeout(timeout);
    win.destroy();
    app.quit();
  } catch (error) {
    console.error(error);
    console.error(errors);
    clearTimeout(timeout);
    win.destroy();
    app.exit(1);
  }
});
