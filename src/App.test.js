import { render, screen } from '@testing-library/react';
import App from './App';

test('renders brand header and registration title', () => {
  render(<App />);
  const brandElement = screen.getByText(/Ageit Endorse Technology/i);
  const titleElement = screen.getByText(/Candidate Registration/i);
  expect(brandElement).toBeInTheDocument();
  expect(titleElement).toBeInTheDocument();
});
