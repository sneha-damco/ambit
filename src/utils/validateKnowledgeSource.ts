export const validateKnowledgeSource = (inputString: string) => {
  const regex1 = /^[a-zA-Z][a-zA-Z0-9_ -]*(?:(?!  )[a-zA-Z0-9_ -])?$/;

  if (/\s{2,}/.test(inputString)) return false;

  if (inputString && !regex1.test(inputString)) return false;

  return true;
};
