import { render, screen, fireEvent } from '@testing-library/react';
import { Navigation } from '@/components/dashboard/Navigation';

describe('Navigation', () => {
  const mockOnViewChange = jest.fn();

  beforeEach(() => {
    mockOnViewChange.mockClear();
  });

  it('should render all navigation items', () => {
    render(<Navigation currentView="sales" onViewChange={mockOnViewChange} />);

    expect(screen.getByText('Sales')).toBeInTheDocument();
    expect(screen.getByText('Deliveries')).toBeInTheDocument();
    expect(screen.getByText('Critical Issues')).toBeInTheDocument();
  });

  it('should highlight the current view', () => {
    render(<Navigation currentView="sales" onViewChange={mockOnViewChange} />);

    const salesButton = screen.getByText('Sales').closest('button');
    expect(salesButton).toHaveClass('bg-blue-500');
  });

  it('should call onViewChange when clicking a navigation item', () => {
    render(<Navigation currentView="sales" onViewChange={mockOnViewChange} />);

    const deliveriesButton = screen.getByText('Deliveries');
    fireEvent.click(deliveriesButton);

    expect(mockOnViewChange).toHaveBeenCalledWith('deliveries');
  });
});

