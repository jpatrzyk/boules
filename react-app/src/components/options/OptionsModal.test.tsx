import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import i18next from 'i18next';
import { I18nextProvider } from 'react-i18next';

import en from 'locale/resources/en.json';
import pl from 'locale/resources/pl.json';
import { calculateScore } from 'hooks/model/useModel';
import { DEFAULT_LINE_LENGTH } from 'utils/constants';
import { OptionsModal } from './OptionsModal';

jest.mock('components/_ui/Modal', () => ({
  Modal: ({ children }: { children: React.ReactNode }) => children,
}));

describe('options summary', () => {
  it.each(['en', 'pl'])('renders interpolated values in %s', async language => {
    const i18n = i18next.createInstance();
    await i18n.init({ lng: language, resources: { en: { translation: en }, pl: { translation: pl } } });
    const conditions = { size: 9, colorsCount: 5, showNextColors: true };
    const html = renderToStaticMarkup(
      <I18nextProvider i18n={i18n}>
        <OptionsModal open initialValue={conditions} onSubmit={() => {}} onCancel={() => {}} />
      </I18nextProvider>,
    );

    expect(html).toContain(`<strong>${DEFAULT_LINE_LENGTH}${language === 'en' ? '-cell-long' : ''}</strong>`);
    expect(html).toContain(`<strong>${calculateScore(DEFAULT_LINE_LENGTH, conditions)}</strong>`);
  });
});