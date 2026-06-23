export function splitLines(text: string): string[] {
  return text.split("\n").filter(Boolean);
}

export function splitParagraphs(text: string): string[] {
  return text.split("\n\n").filter(Boolean);
}

/** Evita palavra viúva: une as duas últimas palavras de cada frase com espaço inseparável. */
export function preventWidows(text: string): string {
  return text
    .split(/(?<=[.!?…])\s+/)
    .map((sentence) => {
      const words = sentence.trim().split(/\s+/);
      if (words.length < 2) return sentence.trim();

      const last = words.pop()!;
      const beforeLast = words.pop()!;
      return [...words, `${beforeLast}\u00A0${last}`].join(" ");
    })
    .join(" ");
}
