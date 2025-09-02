export const validateInput = (query: string) => {
  // Return TRUE if string is EMPTY
  // if (query === '') return true;

  // const regex = /^(?!.*\s{2})[^\s].*$/;
  return /\S/.test(query);
  // return regex.test(query);
};
