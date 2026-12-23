// Full disclosure.. Claude wrote this. Like, all of it, I've barely touched it.

// Characters that can come right before an opening quote
const OPENERS = /[\s([{\u2014\u2013\-\/\u201C\u2018]/;

// Shortened words that start with an apostrophe: ’90s, ’26, ’cause, rock ’n’ roll
const ELISION = /^(?:\d{2}s?\b|cause\b|cos\b|til\b|em\b|tis\b|twas\b|n\b)/i;

const isDigit = (c: string) => /\d/.test(c);
const isWordChar = (c: string) => /[\p{L}\p{N}]/u.test(c);

/**
 * Smart punctuation for frontmatter, matching what Markdown does to post bodies:
 * curly quotes, apostrophes, primes (5′10″), dashes and ellipses.
 */
export function smartPunctuation(input: string): string {
  // Dashes and ellipses first, so the quote logic sees the final characters.
  // "---" must come before "--", or it would become an en dash plus a hyphen.
  const text = input
    .replace(/---/g, "\u2014") // em dash —
    .replace(/--/g, "\u2013") // en dash –
    .replace(/\.\.\./g, "\u2026"); // ellipsis …

  let output = "";
  let doubleOpen = false; // are we inside a “double” quote?
  let singleOpen = false; // are we inside a ‘single’ quote?

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const prev = i > 0 ? text[i - 1] : "";
    const next = text[i + 1] ?? "";
    // Check what's already been written, so “ and ‘ count as openers too
    const last = output.at(-1) ?? "";
    const atOpeningSpot = last === "" || OPENERS.test(last);

    if (char === '"') {
      // Feet and inches (5′10″) always get a prime, even inside a quote
      const afterFeet = /\d\u2032\d+$/.test(output);
      if (isDigit(prev) && (!doubleOpen || afterFeet)) {
        output += "\u2033"; // double prime ″, as in 5′10″ or a 27″ screen
      } else if (doubleOpen) {
        output += "\u201D"; // closing ”
        doubleOpen = false;
      } else if (atOpeningSpot || isWordChar(next)) {
        output += "\u201C"; // opening “
        doubleOpen = true;
      } else {
        output += "\u201D"; // a stray closing quote
      }
    } else if (char === "'") {
      if (isDigit(prev) && !isWordChar(next.replace(/\d/, ""))) {
        output += "\u2032"; // prime ′, as in 5′10″ or 45′
      } else if (atOpeningSpot && ELISION.test(text.slice(i + 1))) {
        output += "\u2019"; // apostrophe at the start of a word: ’90s
      } else if (isWordChar(prev) && isWordChar(next)) {
        output += "\u2019"; // apostrophe inside a word: don’t, Morgan’s, 1990’s
      } else if (singleOpen) {
        output += "\u2019"; // closing ’
        singleOpen = false;
      } else if (atOpeningSpot) {
        output += "\u2018"; // opening ‘
        singleOpen = true;
      } else {
        output += "\u2019"; // plural possessive or stray closer: the students’
      }
    } else {
      output += char;
    }
  }

  return output;
}
