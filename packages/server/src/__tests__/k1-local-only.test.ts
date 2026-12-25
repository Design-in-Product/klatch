import { describe, it, expect } from 'vitest';
import { LISTEN_HOST, allowLocalOrigin } from '../local-only.js';

describe('K1: the server is reachable only from this machine', () => {
  it('listens on the loopback address', () => {
    expect(LISTEN_HOST).toBe('127.0.0.1');
  });

  it('names local origins, on any port', () => {
    for (const o of ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost', 'http://127.0.0.1:5174']) {
      expect(allowLocalOrigin(o)).toBe(o);
    }
  });

  it('names no other origin', () => {
    for (const o of ['', '*', 'null', 'https://example.com', 'http://localhost.example.com',
      'http://127.0.0.1.example.com', 'http://192.168.1.5:5173', 'https://localhost:5173',
      'http://localhost:5173/path', 'http://evil.com#http://localhost']) {
      expect(allowLocalOrigin(o)).toBeNull();
    }
  });
});
