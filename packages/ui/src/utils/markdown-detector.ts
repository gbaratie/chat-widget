/**
 * Detects whether a plain bot text response contains Markdown syntax that
 * warrants rich rendering via rasa-markdown-message.
 *
 * Covers all constructs that mdToHtml() can render:
 *   **bold**, *italic*, ***bold-italic*
 *   # h1 – ###### h6 headings
 *   > blockquotes
 *   - / * / + unordered lists,  1. ordered lists
 *   `inline code`
 *   ``` fenced code blocks
 *   [link](url),  ![image](url)
 *   | table | rows |
 *   --- / *** / ___ horizontal rules
 *   Embedded HTML tags (e.g. <ul>, <strong>)
 */
export const looksLikeMarkdown = (text: string): boolean => {
  if (!text) return false;
  return /\*\*[^*]+\*\*|^#{1,6}\s|^>\s|^[-*+]\s|^\d+\.\s|`[^`]+`|^```|!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|^\|.+\||\-{3,}|\*{3,}|_{3,}|<\/?[a-zA-Z][a-zA-Z0-9]*[^>]*>/m.test(text);
};
