let mergeSort = function (a) {
  // Base case - if the array is length one we don't need to sort anything
  if (a.length === 1) return a;

  // step 1: split the list into 2 roughly equal halves
  let mid = Math.ceil(a.length / 2);
  let b = a.slice(0, mid);
  let c = a.slice(mid, a.length);

  // step 2: sort each half
  b = mergeSort(b);
  c = mergeSort(c);

  // step 3: merge the sorted halves
  return merge(b, c);
};

let merge = function (a, b) {
  let merged = [];

  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) merged.push(a[i++]);
    else if (a[i] > b[j]) merged.push(b[j++]);
  }
  for (; i < a.length; i++) {
    merged.push(a[i]);
  }
  for (; j < b.length; j++) {
    merged.push(b[j]);
  }

  return merged;
};

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));
