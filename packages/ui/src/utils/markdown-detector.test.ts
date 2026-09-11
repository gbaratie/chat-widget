import { looksLikeMarkdown } from './markdown-detector';

describe('looksLikeMarkdown', () => {
  // ---- Falsy inputs ----
  it('returns false for empty string', () => {
    expect(looksLikeMarkdown('')).toBe(false);
  });

  it('returns false for null/undefined (cast to any)', () => {
    expect(looksLikeMarkdown(null as any)).toBe(false);
    expect(looksLikeMarkdown(undefined as any)).toBe(false);
  });

  it('returns false for plain prose', () => {
    expect(looksLikeMarkdown('Hello, how can I help you today?')).toBe(false);
    expect(looksLikeMarkdown('Your contract expires in 15 days.')).toBe(false);
  });

  // ---- Emphasis ----
  it('returns true for bold text', () => {
    expect(looksLikeMarkdown('Your **franchise vol** is 150 €.')).toBe(true);
  });

  // ---- Headings ----
  it('returns true for h1 heading', () => {
    expect(looksLikeMarkdown('# Summary\n\nSome text.')).toBe(true);
  });

  it('returns true for h3 heading', () => {
    expect(looksLikeMarkdown('### Details\n\nMore info.')).toBe(true);
  });

  // ---- Lists ----
  it('returns true for unordered list', () => {
    expect(looksLikeMarkdown('- Item 1\n- Item 2')).toBe(true);
  });

  it('returns true for ordered list', () => {
    expect(looksLikeMarkdown('1. First step\n2. Second step')).toBe(true);
  });

  // ---- Blockquote ----
  it('returns true for blockquote', () => {
    expect(looksLikeMarkdown('> This is a quote.')).toBe(true);
  });

  // ---- Code ----
  it('returns true for inline code', () => {
    expect(looksLikeMarkdown('Run `npm install` to install.')).toBe(true);
  });

  it('returns true for fenced code block', () => {
    expect(looksLikeMarkdown('```\nconst x = 1;\n```')).toBe(true);
  });

  // ---- Links & images ----
  it('returns true for a markdown link', () => {
    expect(looksLikeMarkdown('[See conditions](https://example.com)')).toBe(true);
  });

  it('returns true for a markdown image', () => {
    expect(looksLikeMarkdown('![Logo](https://example.com/logo.png)')).toBe(true);
  });

  // ---- Tables ----
  it('returns true for a GFM table row', () => {
    expect(looksLikeMarkdown('| Garantie | Franchise |\n|---|---|\n| Vol | 150 € |')).toBe(true);
  });

  // ---- Horizontal rule ----
  it('returns true for a dashes horizontal rule', () => {
    expect(looksLikeMarkdown('---')).toBe(true);
  });

  it('returns true for an asterisks horizontal rule', () => {
    expect(looksLikeMarkdown('***')).toBe(true);
  });

  // ---- Embedded HTML ----
  it('returns true for embedded HTML tags', () => {
    expect(looksLikeMarkdown('<strong>Franchise</strong>: 150 €.')).toBe(true);
  });
});
