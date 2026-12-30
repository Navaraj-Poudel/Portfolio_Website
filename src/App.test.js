import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders approved portfolio content without a resume link', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Hi, I'm Navaraj Poudel/i })).toBeInTheDocument();
  expect(screen.getByText('Graduate Certificate in Data Analytics', { selector: 'h3' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Bike Rental Demand/i })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /resume/i })).not.toBeInTheDocument();
  expect(screen.queryByText(/Troy VanWagner/i)).not.toBeInTheDocument();
});

test('menu toggles and closes on navigation', () => {
  render(<App />);
  const menu = screen.getByRole('button', { name: /toggle navigation/i });
  fireEvent.click(menu);
  expect(menu).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('link', { name: 'About' }));
  expect(menu).toHaveAttribute('aria-expanded', 'false');
});
