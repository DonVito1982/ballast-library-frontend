import { render } from '@testing-library/react';
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';

/**
 * Custom render que incluye los providers necesarios
 * Uso: import { renderWithProviders } from './test-utils';
 */
export function renderWithProviders(ui, options = {}) {
  function Wrapper({ children }) {
    return (
      <ChakraProvider value={defaultSystem}>
        {children}
      </ChakraProvider>
    );
  }

  return render(ui, { wrapper: Wrapper, ...options });
}

// Re-exportar todo de @testing-library/react
export * from '@testing-library/react';

// Sobrescribir render con nuestra versión custom
export { renderWithProviders as render };
