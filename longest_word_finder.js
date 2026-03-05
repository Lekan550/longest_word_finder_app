function findLongestWordLength(str) {
  const words = str.split(" ");

  let longest = 0;

  for (let i = 0; i < words.length; i++) {

    const cleanWord = words[i].replace(/[^a-zA-Z]/g, "");

    if (cleanWord.length > longest) {
      longest = cleanWord.length;
    }
  }

  return longest;
}