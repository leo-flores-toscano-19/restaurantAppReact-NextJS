// Pure sorting utility function
export interface SortOptions {
  sortBy: string;
  sortDirection: 'asc' | 'desc';
}

export function sortArray<T>(array: T[], options: SortOptions): T[] {
  const { sortBy, sortDirection } = options;
  const sorted = [...array]; // Create a copy

  sorted.sort((a, b) => {
    const aValue = (a as any)[sortBy];
    const bValue = (b as any)[sortBy];

    // Handle numeric values
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' 
        ? aValue - bValue 
        : bValue - aValue;
    }

    // Handle string values
    const aStr = String(aValue).toLowerCase();
    const bStr = String(bValue).toLowerCase();
    
    if (sortDirection === 'asc') {
      return aStr.localeCompare(bStr);
    } else {
      return bStr.localeCompare(aStr);
    }
  });

  return sorted;
}

