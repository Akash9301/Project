import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from './components/Common/Footer';
import { NavbarLinks } from './data/navbar-links';

describe('Branding cleanup', () => {
  test('removes About and Contact navigation links', () => {
    const titles = NavbarLinks.map((link) => link.title);
    expect(titles).not.toContain('About Us');
    expect(titles).not.toContain('Contact Us');

    const paths = NavbarLinks.map((link) => link.path).filter(Boolean);
    expect(paths).not.toContain('/about');
    expect(paths).not.toContain('/contact');
  });

  test('removes CodeHelp references from the footer', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    expect(screen.queryByText(/CodeHelp/i)).not.toBeInTheDocument();
  });
});
