// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import React from 'react';

// Mock Framer Motion - create forwardRef components that filter out motion props
const createMotionComponent = (type: string) => React.forwardRef<any, any>((props, ref) => {
  const {
    animate,
    initial,
    exit,
    variants,
    transition,
    whileHover,
    whileTap,
    whileFocus,
    whileDrag,
    whileInView,
    viewport,
    layoutId,
    layout,
    layoutDependency,
    onAnimationStart,
    onAnimationComplete,
    onUpdate,
    onAnimationUpdate,
    onDrag,
    onDragStart,
    onDragEnd,
    onDirectionLock,
    onDragTransitionEnd,
    onHoverStart,
    onHoverEnd,
    onTap,
    onTapStart,
    onTapCancel,
    onPan,
    onPanStart,
    onPanSessionStart,
    onPanEnd,
    drag,
    dragConstraints,
    dragElastic,
    dragMomentum,
    dragPropagation,
    dragSnapToOrigin,
    dragTransition,
    ...domProps
  } = props;

  return React.createElement(type, { ref, ...domProps });
});

jest.mock('framer-motion', () => ({
  motion: {
    div: createMotionComponent('div'),
    span: createMotionComponent('span'),
    article: createMotionComponent('article'),
    section: createMotionComponent('section'),
    button: createMotionComponent('button'),
    nav: createMotionComponent('nav'),
    ul: createMotionComponent('ul'),
    li: createMotionComponent('li'),
    h1: createMotionComponent('h1'),
    h2: createMotionComponent('h2'),
    h3: createMotionComponent('h3'),
    p: createMotionComponent('p'),
    img: createMotionComponent('img'),
    form: createMotionComponent('form'),
    input: createMotionComponent('input'),
    textarea: createMotionComponent('textarea'),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  useAnimation: () => ({
    start: jest.fn(),
    stop: jest.fn(),
    set: jest.fn(),
  }),
  useMotionValue: (initial: any) => ({ get: () => initial, set: jest.fn() }),
  useTransform: () => ({ get: () => 0, set: jest.fn() }),
  useSpring: () => ({ get: () => 0, set: jest.fn() }),
  useScroll: () => ({
    scrollY: { get: () => 0, set: jest.fn() },
    scrollX: { get: () => 0, set: jest.fn() },
    scrollYProgress: { get: () => 0, set: jest.fn() },
    scrollXProgress: { get: () => 0, set: jest.fn() },
  }),
  useViewportScroll: () => ({
    scrollY: { get: () => 0, set: jest.fn() },
    scrollX: { get: () => 0, set: jest.fn() },
    scrollYProgress: { get: () => 0, set: jest.fn() },
    scrollXProgress: { get: () => 0, set: jest.fn() },
  }),
  useInView: () => true,
  useDragControls: () => ({
    start: jest.fn(),
  }),
}));

// Mock IntersectionObserver
const mockIntersectionObserver = jest.fn().mockImplementation((callback, options) => {
  const instance = {
    observe: jest.fn().mockImplementation(() => {
      // Simulate intersection for testing
      setTimeout(() => {
        callback([{
          isIntersecting: true,
          target: document.createElement('div'),
          intersectionRatio: 1,
          boundingClientRect: {},
          intersectionRect: {},
          rootBounds: {},
          time: Date.now()
        }]);
      }, 100);
    }),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
    root: null,
    rootMargin: '',
    thresholds: [],
  };
  return instance;
});

window.IntersectionObserver = mockIntersectionObserver;
global.IntersectionObserver = mockIntersectionObserver;

// Mock react-intersection-observer specifically
const mockUseInView = jest.fn(() => ({
  ref: jest.fn(),
  inView: true,
  entry: {},
}));

jest.mock('react-intersection-observer', () => ({
  useInView: mockUseInView,
  InView: ({ children }: { children: any }) => children({ inView: true, entry: {}, ref: jest.fn() }),
}));

// Mock ResizeObserver
const mockResizeObserver = jest.fn().mockImplementation((callback) => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));
window.ResizeObserver = mockResizeObserver;
global.ResizeObserver = mockResizeObserver;

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // Deprecated
    removeListener: jest.fn(), // Deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(() => null),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock sessionStorage
const sessionStorageMock = {
  getItem: jest.fn(() => null),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'sessionStorage', {
  value: sessionStorageMock,
});

// Mock HTMLMediaElement
Object.defineProperty(HTMLMediaElement.prototype, 'muted', {
  writable: true,
  value: false,
});

Object.defineProperty(HTMLMediaElement.prototype, 'play', {
  writable: true,
  value: jest.fn().mockImplementation(() => Promise.resolve()),
});

Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
  writable: true,
  value: jest.fn(),
});

// Mock window.scrollTo
Object.defineProperty(window, 'scrollTo', {
  value: jest.fn(),
  writable: true,
});

// Mock document.elementFromPoint
Object.defineProperty(document, 'elementFromPoint', {
  value: jest.fn(() => null),
  writable: true,
});

// Mock window.getComputedStyle
Object.defineProperty(window, 'getComputedStyle', {
  value: jest.fn(() => ({
    getPropertyValue: jest.fn(() => ''),
    marginTop: '0px',
    marginBottom: '0px',
    paddingTop: '0px',
    paddingBottom: '0px',
    fontSize: '16px',
    lineHeight: '1.5',
  })),
  writable: true,
});

// Mock requestAnimationFrame
Object.defineProperty(window, 'requestAnimationFrame', {
  value: jest.fn(callback => setTimeout(callback, 16)),
  writable: true,
});

Object.defineProperty(window, 'cancelAnimationFrame', {
  value: jest.fn(id => clearTimeout(id)),
  writable: true,
});

// Suppress console errors for tests (optional - can be removed if you want to see them)
const originalError = console.error;
beforeAll(() => {
  console.error = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Warning:') || 
       args[0].includes('The above error occurred') ||
       args[0].includes('ErrorBoundary caught an error') ||
       args[0].includes('React does not recognize') ||
       args[0].includes('Unknown event handler property') ||
       args[0].includes('Cannot destructure property') ||
       args[0].includes('useInView'))
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});
