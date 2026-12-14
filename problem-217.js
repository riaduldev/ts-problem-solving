var containsDuplicate = function (nums) {
  const seenNumbers = new Set();
  const duplicates = [];

  for (const num of nums) {
    if (seenNumbers.has(num)) {
      duplicates.push(num);
    } else {
      seenNumbers.add(num);
    }
  }

  if (duplicates.length > 0) {
    return true;
  } else {
    return false;
  }
};

console.log(containsDuplicate([1, 2, 3,1]));
console.log(containsDuplicate([1,2,3,4]));
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]));
