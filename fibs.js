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
