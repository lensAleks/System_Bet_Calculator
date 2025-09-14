import { render, screen } from '@testing-library/react';
import App from './App';

test('renders System Bet Calculator title', () => {
  render(<App />);
  const titleElement = screen.getByText(/System Bet Calculator/i);
  expect(titleElement).toBeInTheDocument();
});
