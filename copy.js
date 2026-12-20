function getFrequency(num) {
  const counts = {};
  for (const n of num) {
    counts[n] = (counts[n] || 0) + 1;
  }
  return counts;
}

const exactDouble = (num) => {
  let pair = 1;
  let found = false;

  for (let i = 0; i < num.length; i++) {
    found = found || (num[i] !== num[i - 1] && pair === 2);
    pair = num[i] === num[i - 1] ? pair + 1 : 1;
  }
  return found || pair === 2;
};

const double = (num) => {
  let pair = false;
  for (let i = 0; i < num.length; i++) {
    pair = pair || num[i] === num[i + 1];
  }
  return pair;
};

const notDecreasing = (num) => {
  for (let i = 0; i < num.length; i++) {
    if (num[i] > num[i + 1]) {
      return false;
    }
  }

  return true;
};

const main = () => {
  const MAX = 784956;
  const MIN = 240298;

  let count = 0;
  let num = MIN;

  while (num <= MAX) {
    number = num.toString();

    count += Number(notDecreasing(number) && exactDouble(number));
    num += 1;
  }
  return count;
};
console.log(main());
