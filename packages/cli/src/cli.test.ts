import { describe, expect, it } from 'vitest';
import { run } from './cli.js';
import pkg from '../package.json' with { type: 'json' };

describe('run', () => {
  it('prints the package version for --version', () => {
    const lines: string[] = [];
    expect(run(['--version'], (l) => lines.push(l))).toBe(0);
    expect(lines).toEqual([pkg.version]);
  });

  it('prints a not-released notice by default', () => {
    const lines: string[] = [];
    expect(run([], (l) => lines.push(l))).toBe(0);
    expect(lines.join('\n')).toContain('not released yet');
  });
});
