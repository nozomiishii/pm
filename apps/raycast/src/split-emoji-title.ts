const EMOJI_REGEX = /[\p{Extended_Pictographic}\p{Regional_Indicator}\u{20E3}]/u;
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

export function splitEmojiTitle(name: string): { emoji?: string; title: string } {
  const trimmed = name.trim();
  const first = segmenter.segment(trimmed)[Symbol.iterator]().next().value?.segment;

  if (!first || !EMOJI_REGEX.test(first)) {
    return { title: trimmed };
  }

  const rest = trimmed.slice(first.length).trim();

  return rest ? { emoji: first, title: rest } : { title: trimmed };
}
