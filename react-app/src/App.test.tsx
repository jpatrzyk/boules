import React from 'react';
import { act } from 'react';
import { createRoot, Root } from 'react-dom/client';

import './locale/init';
import { loadCurrentGame } from './utils/storage';

import App from './App';

jest.mock('./components/game-over/GameOverModal', () => ({
  GameOverModal: () => <div />,
}));
jest.mock('./components/leaderboard/LeaderboardSection', () => ({
  LeaderboardSection: () => <div />,
}));
jest.mock('./components/options/OptionsSection', () => ({
  OptionsSection: () => <div />,
}));
jest.mock('./components/tutorial/TutorialSection', () => ({
  TutorialSection: () => <div />,
}));
jest.mock('./components/load-game/LoadGameSection', () => ({
  LoadGameSection: () => <div />,
}));
jest.mock('./components/save-game/SaveGameSection', () => ({
  SaveGameSection: () => <div />,
}));
jest.mock('./components/install-prompt/InstallPromptSection', () => ({
  InstallPromptSection: () => <div />,
}));
jest.mock('./utils/storage', () => ({
  loadCurrentGame: jest.fn(async () => {}),
  persistCurrentGame: jest.fn(async () => {}),
}));

describe('App', () => {
  let container: HTMLDivElement | null = null;
  let root: Root | null = null;
  beforeEach(() => {
    const appContainer = document.createElement('div');
    container = appContainer;
    document.body.appendChild(appContainer);
    root = createRoot(appContainer);
    jest.resetAllMocks();
  });

  afterEach(async () => {
    if (root) {
      const appRoot = root;
      root = null;
      await act(async () => {
        appRoot.unmount();
      });
    }
    if (container) {
      container.remove();
      container = null;
    }
  });

  it('renders without crashing', async () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    const appRoot = root;
    if (!appRoot) {
      throw new Error('React root was not initialized');
    }

    await act(async () => {
      appRoot.render(<App />);
    });

    expect(container?.querySelector('.App')).not.toBeNull();
    expect(consoleError).not.toHaveBeenCalled();
  });

  it('calls loadCurrentGame on mount', async () => {
    const appRoot = root;
    if (!appRoot) {
      throw new Error('React root was not initialized');
    }

    await act(async () => {
      appRoot.render(<App />);
    });
    expect(loadCurrentGame).toHaveBeenCalled();
  });
});
