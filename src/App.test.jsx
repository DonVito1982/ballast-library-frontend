import { render, screen, waitFor } from './test-utils';
import App from './App';

describe('App', () => {
  it('renders without crashing', async () => {
    render(<App />);
    // Wait for any async updates to complete
    await waitFor(() => {
      expect(screen.getByRole('tab', { name: /login/i })).toBeInTheDocument();
    });
  });

  it('shows login page when user is not authenticated', async () => {
    render(<App />);
    // Wait for the component to fully render and settle
    await waitFor(() => {
      expect(screen.getByRole('tab', { name: /login/i })).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeInTheDocument();
  });
});
