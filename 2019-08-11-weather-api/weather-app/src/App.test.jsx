import { expect, it } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

it('renders and unmounts the weather app', () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  act(() => root.render(<App />));
  expect(container.querySelector('.App').textContent.trim()).toBe('App');
  act(() => root.unmount());
  expect(container.childElementCount).toBe(0);
});
