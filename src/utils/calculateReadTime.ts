const wordsPerMinute = 255;

export function calculateReadTime(content: string): number {
  const wordCount = content.length;
  return (wordCount / wordsPerMinute) * 60;
}
