function fibs(n) {
  let output = [];
  const base = [0, 1];

  for (let i = 0; i <= n; i++) {
    if (i < 2) {
      output[i] = base[i];
    } else {
      let newVal = output[i - 1] + output[i - 2];
      output[i] = newVal;
    }
  }

  return output;
}
console.log(fibs(17));

let fibsRec = function (n) {
  if (n <= 0) return [0];
  if (n === 1) return [0, 1];

  let prev = fibsRec(n - 1);
  prev.push(prev[n - 1] + prev[n - 2]);
  return prev;
};

console.log(fibsRec(8));
