import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  it('renders application heading', () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>
    );
    expect(screen.getByRole('heading', { name: /year by year/i })).toBeInTheDocument();
  });

  it('navigates to Settings page and back to Home', () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole('link', { name: 'Settings' }));
    expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Theme' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /back/i }));
    expect(screen.getByRole('heading', { name: /year by year/i })).toBeInTheDocument();
  });
});
