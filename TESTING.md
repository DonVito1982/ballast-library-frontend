# Testing Guide

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in watch mode (recommended during development)
```bash
npm run test:watch
```

### Generate coverage report
```bash
npm run test:coverage
```

Coverage report will be generated in `coverage/` directory.

## Writing Tests

### Testing Components

Use the custom render from `test-utils.jsx` which includes ChakraProvider:

```javascript
import { render, screen } from './test-utils';
import MyComponent from './components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### Testing API Functions

API functions use `fetch` and `localStorage`, which are mocked globally:

```javascript
import { getBooks } from './api';

describe('getBooks', () => {
  it('fetches books from API', async () => {
    const mockBooks = [{ id: 1, title: 'Test Book' }];
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockBooks,
    });

    const books = await getBooks();
    expect(books).toEqual(mockBooks);
    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:3000/books',
      expect.any(Object)
    );
  });
});
```

### Mocking localStorage

localStorage is mocked globally. You can set return values:

```javascript
localStorage.getItem.mockReturnValue('fake-token');
```

### User Interactions

Use `@testing-library/user-event` for realistic user interactions:

```javascript
import { render, screen } from './test-utils';
import userEvent from '@testing-library/user-event';

it('handles button click', async () => {
  const user = userEvent.setup();
  render(<MyButton />);
  await user.click(screen.getByRole('button'));
  // assertions...
});
```

## Best Practices

1. **Use semantic queries**: Prefer `getByRole`, `getByLabelText` over `getByTestId`
2. **Test behavior, not implementation**: Focus on what the user sees and does
3. **Keep tests isolated**: Each test should be independent
4. **Use descriptive test names**: `it('shows error message when login fails')` not `it('test 1')`
5. **Avoid testing implementation details**: Don't test internal state or methods

## Resources

- [React Testing Library Docs](https://testing-library.com/docs/react-testing-library/intro/)
- [Jest Docs](https://jestjs.io/docs/getting-started)
- [Common Testing Mistakes](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
