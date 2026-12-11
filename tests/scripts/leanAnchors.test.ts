import { describe, expect, it } from 'vitest';
import { declarationAnchors, highlightLean } from '../../scripts/site/lean.ts';

const SOURCE = [
  'module',
  '',
  '@[expose] public section',
  '',
  'namespace Pick',
  '',
  'def cross (u v : ℤ × ℤ) : ℤ := u.1 * v.2 - u.2 * v.1',
  '',
  'namespace LatticePolygon',
  '',
  'noncomputable def area : ℝ := 0',
  '',
  'end LatticePolygon',
  '',
  'theorem pick_triangle : True := trivial',
  '',
  '@[simp] lemma cross_self (u : ℤ × ℤ) : cross u u = 0 := by ring',
  '',
  'end Pick',
].join('\n');

describe('Lean declaration anchors', () => {
  it('names each declaration by its full name, following namespaces', () => {
    expect([...declarationAnchors(SOURCE)]).toEqual([
      [7, 'Pick.cross'],
      [11, 'Pick.LatticePolygon.area'],
      [15, 'Pick.pick_triangle'],
      [17, 'Pick.cross_self'],
    ]);
  });

  it('puts the anchor on the highlighted line', async () => {
    const html = await highlightLean(SOURCE);
    expect(html).toContain('id="Pick.pick_triangle"');
    expect(html).toContain('id="Pick.LatticePolygon.area"');
  });
});
