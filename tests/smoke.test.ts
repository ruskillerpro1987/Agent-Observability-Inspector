import './_guard.mjs';
import { describe, it, expect } from 'vitest';
import { App } from '../src/App';
import { ROOT_ELEMENT_ID } from '../src/main';

describe('Frontend Smoke Test', () => {
  it('should export valid App component function', () => {
    expect(typeof App).toBe('function');
  });

  it('should return valid React element structure from App', () => {
    const element = App();
    expect(element).toBeDefined();
    expect(element.type).toBe('main');
  });

  it('should have valid default DOM root container id', () => {
    expect(ROOT_ELEMENT_ID).toBe('root');
  });
});
