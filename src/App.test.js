import { render, screen } from '@testing-library/react';
import App from './App';

test('renders React 17 Features Demo header', () => {
  render(<App />);
  const heading = screen.getByText(/React 17 Features Demo/i);
  expect(heading).toBeInTheDocument();
});
