import '@testing-library/jest-dom';

// Polyfill for structuredClone (required by Chakra UI)
if (typeof global.structuredClone === 'undefined') {
  global.structuredClone = (obj) => {
    if (obj === undefined) return undefined;
    if (obj === null) return null;
    return JSON.parse(JSON.stringify(obj));
  };
}

// Mock global de localStorage
let store = {};

const getItemMock = jest.fn((key) => store[key] || null);
const setItemMock = jest.fn((key, value) => {
  store[key] = value.toString();
});
const removeItemMock = jest.fn((key) => {
  delete store[key];
});
const clearMock = jest.fn(() => {
  store = {};
});

Object.defineProperty(global, 'localStorage', {
  value: {
    getItem: getItemMock,
    setItem: setItemMock,
    removeItem: removeItemMock,
    clear: clearMock,
  },
  writable: true,
});

// Mock global de fetch
global.fetch = jest.fn();

// Reset de mocks antes de cada test
beforeEach(() => {
  store = {};
  getItemMock.mockClear();
  setItemMock.mockClear();
  removeItemMock.mockClear();
  clearMock.mockClear();
  global.fetch.mockClear();
});
