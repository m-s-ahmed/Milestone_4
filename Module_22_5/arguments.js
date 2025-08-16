function add(num1, num2) {
  console.log(num1, num2);
  console.log(arguments);
  console.log(arguments[0]);
  //array like object
}
add(10, 20, 30, 40, 50);
