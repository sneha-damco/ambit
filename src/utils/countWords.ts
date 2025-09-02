export const countWords = (text: string, word: string) => {
  const regex = new RegExp(word.toLowerCase(), 'g');
  const count = (text.toLowerCase().match(regex) || []).length;
  return count;
};
