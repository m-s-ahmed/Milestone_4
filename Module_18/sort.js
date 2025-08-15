const names = ["sajid", "ahmed", "md", "rafiur", "rahman", "sameen"];
names.sort();
console.log(names);

const numbers = [1, 5, 100, 15, 12, 8, 2, 28];
const sorted_numbers = numbers.sort(function (a, b) {
  return a - b;
});
console.log(numbers);
