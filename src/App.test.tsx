import { GoogleOAuthProvider } from '@react-oauth/google';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Provider } from 'react-redux';
import { store } from '@/store';

function renderApp() {
  return render(
    <ThemeProvider>
      <GoogleOAuthProvider clientId="test-google-client-id">
        <Provider store={store}>
          <AuthProvider>
            <App />
          </AuthProvider>
        </Provider>
      </GoogleOAuthProvider>
    </ThemeProvider>
  );
}

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.localStorage.setItem(
      'user',
      JSON.stringify({
        email: 'anton@example.com',
        name: 'Anton',
      })
    );
    window.history.pushState({}, '', '/');
  });

  it('renders application heading', () => {
    renderApp();
    expect(screen.getByRole('heading', { name: /year by year/i })).toBeInTheDocument();
  });

  it('navigates to Settings page and back to Home', () => {
    renderApp();

    fireEvent.click(screen.getByRole('link', { name: 'Settings' }));
    expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Theme' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /back/i }));
    expect(screen.getByRole('heading', { name: /year by year/i })).toBeInTheDocument();
  });
});
