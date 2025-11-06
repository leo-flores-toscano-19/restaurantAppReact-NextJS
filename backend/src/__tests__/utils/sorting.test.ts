import { sortArray, SortOptions } from '../../utils/sorting';

describe('sortArray', () => {
  const testData = [
    { name: 'Charlie', age: 30, score: 85 },
    { name: 'Alice', age: 25, score: 90 },
    { name: 'Bob', age: 35, score: 75 },
  ];

  it('should sort strings in ascending order', () => {
    const options: SortOptions = { sortBy: 'name', sortDirection: 'asc' };
    const result = sortArray(testData, options);

    expect(result[0].name).toBe('Alice');
    expect(result[1].name).toBe('Bob');
    expect(result[2].name).toBe('Charlie');
  });

  it('should sort strings in descending order', () => {
    const options: SortOptions = { sortBy: 'name', sortDirection: 'desc' };
    const result = sortArray(testData, options);

    expect(result[0].name).toBe('Charlie');
    expect(result[1].name).toBe('Bob');
    expect(result[2].name).toBe('Alice');
  });

  it('should sort numbers in ascending order', () => {
    const options: SortOptions = { sortBy: 'age', sortDirection: 'asc' };
    const result = sortArray(testData, options);

    expect(result[0].age).toBe(25);
    expect(result[1].age).toBe(30);
    expect(result[2].age).toBe(35);
  });

  it('should sort numbers in descending order', () => {
    const options: SortOptions = { sortBy: 'score', sortDirection: 'desc' };
    const result = sortArray(testData, options);

    expect(result[0].score).toBe(90);
    expect(result[1].score).toBe(85);
    expect(result[2].score).toBe(75);
  });

  it('should not mutate the original array', () => {
    const original = [...testData];
    const options: SortOptions = { sortBy: 'name', sortDirection: 'asc' };
    sortArray(testData, options);

    expect(testData).toEqual(original);
  });
});

