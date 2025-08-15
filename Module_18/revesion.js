/**
 *1.const
 * 2.let
 * 3.const
 */

const price = 100;
console.log(price);

let namee = "Md. Sajid Ahmed";
console.log(namee);

const isPoor = false;

//Non-primitive data
const friends = ["elon", "mark", "bill", "jeff"];
console.log(friends);

const student = {
  name: "Md.Sajid Ahmed",
  roll: 101,
  age: 20,
  address: "binodpud",
};
console.log(student);

//condition

let condition = 1;
if (condition == 1) {
  console.log("Condition Satisfied");
} else {
  console.log("Condtion is not satisfied");
}

//looping

let pushUp = 0;
while (pushUp < 10) {
  console.log("Push up dite thako", pushUp);
  pushUp += 1;
}

const fruits = ["Apple", "Banana", "Anar", "Watermelon", "Daav"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

let k = 0;
while (k < fruits.length) {
  console.log(fruits[k]);
  k++;
}

const numbers = [1, 2, 3, 4, 5];
const reversed = [];
// for (let i = 0; i < numbers.length; i++) {
//   console.log(numbers[i]);
//   reversed.unshift(numbers[i]);
// }
// console.log(reversed);

const result = numbers.reverse();
console.log(result);
