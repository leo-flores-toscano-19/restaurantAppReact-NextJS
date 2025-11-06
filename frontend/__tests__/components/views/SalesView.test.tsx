import { render, screen, waitFor } from '@testing-library/react';
import { SalesView } from '@/components/views/SalesView';

// Mock fetch
global.fetch = jest.fn();

describe('SalesView', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it('should display loading state initially', () => {
    (global.fetch as jest.Mock).mockImplementation(
      () =>
        new Promise(() => {
          // Never resolves to keep loading state
        })
    );

    render(<SalesView />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('should display sales data after loading', async () => {
    const mockData = {
      stores: [
        {
          storeName: 'Test Store',
          currentSales: 1000000,
          previousYearSales: 950000,
          percentageChange: 5.26,
          transactions: 10000,
        },
      ],
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    render(<SalesView />);

    await waitFor(() => {
      expect(screen.getByText('Store Sales')).toBeInTheDocument();
      expect(screen.getByText('Test Store')).toBeInTheDocument();
    });
  });

  it('should display error message on fetch failure', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    render(<SalesView />);

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });
});

