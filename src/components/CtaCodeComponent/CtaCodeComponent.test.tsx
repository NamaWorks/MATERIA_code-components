import { render, screen, fireEvent } from '@testing-library/react';
import { CtaCodeComponent } from './CtaCodeComponent';

describe('CtaCodeComponent', () => {
  it('renders without crashing', () => {
    render(<CtaCodeComponent />);
  });

  it('renders the default title', () => {
    render(<CtaCodeComponent />);
    expect(screen.getByText('EMPIEZA TU PROYECTO')).toBeInTheDocument();
  });

  it('renders a custom title', () => {
    render(<CtaCodeComponent title="CONTACTA AHORA" />);
    expect(screen.getByText('CONTACTA AHORA')).toBeInTheDocument();
  });

  it('renders as an anchor with the given href', () => {
    render(<CtaCodeComponent href="/contacto" />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/contacto');
  });

  it('renders with the dark background', () => {
    const { container } = render(<CtaCodeComponent />);
    expect(container.querySelector('.bg-\\[\\#353535\\]')).toBeInTheDocument();
  });

  it('renders two svg icons (default and hovered)', () => {
    const { container } = render(<CtaCodeComponent />);
    expect(container.querySelectorAll('svg').length).toBe(2);
  });

  it('shows default icon and hides hovered icon before hover', () => {
    const { container } = render(<CtaCodeComponent />);
    const spans = container.querySelectorAll<HTMLSpanElement>('[style*="opacity"]');
    expect(spans[0].style.opacity).toBe('1');
    expect(spans[1].style.opacity).toBe('0');
  });

  it('swaps icons on mouseenter and restores on mouseleave', () => {
    const { container } = render(<CtaCodeComponent />);
    const link = container.querySelector('a')!;
    const spans = container.querySelectorAll<HTMLSpanElement>('[style*="opacity"]');

    fireEvent.mouseEnter(link);
    expect(spans[0].style.opacity).toBe('0');
    expect(spans[1].style.opacity).toBe('1');

    fireEvent.mouseLeave(link);
    expect(spans[0].style.opacity).toBe('1');
    expect(spans[1].style.opacity).toBe('0');
  });
});
