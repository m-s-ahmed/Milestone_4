const array1 = [1, 2, 3, 4, 5];
console.log(array1);

const array2 = [];
for (const a of array1) {
  array2.push(a);
}
console.log(array2);

array2.push(100);
console.log(array2);

const array3=Array.from(array1);
console.log(array3);

const array4=[].concat(array1);
console.log(array4);

const array5=[...array1];
console.log(array5);
