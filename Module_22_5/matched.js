const numbers = [45, 65, 25, 29, 23];
for (let i = 0; i < numbers.length; i++) {
  const number = numbers[i];
  console.log(number);
}

console.log("****************");

for (const n of numbers) {
  console.log(n);
}

const products = [
  { id: 1, name: "a", price: 10 },
  { id: 2, name: "b", price: 10 },
  { id: 3, name: "c phone", price: 10 },
  { id: 4, name: "d", price: 10 },
  { id: 5, name: "e phone", price: 10 },
  { id: 6, name: "f", price: 10 },
  { id: 7, name: "g", price: 10 },
  { id: 8, name: "h", price: 10 },
  { id: 9, name: "i", price: 10 },
  { id: 10, name: "j", price: 10 },
];

for (const product of products) {
  console.log(product);
}

function matchedProducts(products, search) {
  const matched = [];
  for (const product of products) {
    if (product.name.toLowerCase().includes(search.toLowerCase())) {
      matched.push(product);
    }
  }
  return matched;
}

console.log(matchedProducts(products, "phone"));
