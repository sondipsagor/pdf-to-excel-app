export function normalizeBengali(text: string): string {
  const BENGALI_RANGE = /[\u0980-\u09FF]/;
  if (!BENGALI_RANGE.test(text)) return text;

  return (
    text
      .normalize("NFC")
      .replace(/\u200D/g, "")
      .replace(/\u200C/g, "")
      .replace(/\u09B0\u09CD\u200D/g, "\u09B0\u09CD")
      .replace(/\u09B0\u09CD(?=[\u0980-\u09AF])/g, "\u09CD\u09B0")
      .replace(/\u09CD(\u09BE)/g, "\u09BE")
      .replace(/\u09CD(\u09BF)/g, "\u09BF")
      .replace(/\u09CD(\u09C0)/g, "\u09C0")
      .replace(/\u09CD(\u09C1)/g, "\u09C1")
      .replace(/\u09CD(\u09C2)/g, "\u09C2")
      .replace(/\u09CD(\u09C3)/g, "\u09C3")
      .replace(/\u09CD(\u09C4)/g, "\u09C4")
      .replace(/\u09CD(\u09E2)/g, "\u09E2")
      .replace(/\u09CD(\u09E3)/g, "\u09E3")
      .replace(/([^\u0980-\u09FF])\u09CD/g, "$1")
      .replace(/\u09CD([^\u0980-\u09FF])/g, "$1")
      .replace(/\u09CD\u09AF/g, "\u09CD\u09AF")
      .replace(/[\u00A0\u2000-\u200F\u2028-\u202F\uFEFF]/g, " ")
      .replace(/ +/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );
}