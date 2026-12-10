import { describe, expect, it } from 'vitest';
import { findLeanComments } from '../../scripts/check-no-lean-comments.ts';

describe('findLeanComments', () => {
  it('accepts code without comments', () => {
    expect(findLeanComments('def area : ℕ := 2 - 1\ntheorem t : 1 = 1 := rfl\n')).toEqual([]);
  });

  it('finds line comments', () => {
    expect(findLeanComments('def a := 1\n-- note\n')).toEqual([{ line: 2, text: '-- note' }]);
  });

  it('finds block comments and docstrings, and keeps counting lines after them', () => {
    const source = '/-- doc -/\ndef a := 1\n/- one\ntwo -/\n-- three\n';
    expect(findLeanComments(source)).toEqual([
      { line: 1, text: '/-- doc -/' },
      { line: 3, text: '/- one' },
      { line: 5, text: '-- three' },
    ]);
  });

  it('ignores comment markers inside strings', () => {
    expect(findLeanComments('def s := "a -- b /- c"\ndef t := "q\\" -- r"\n')).toEqual([]);
  });
});
