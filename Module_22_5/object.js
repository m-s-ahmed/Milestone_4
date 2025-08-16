const student = {
  name: "Sakib Khan",
  id: 121,
  address: "movie cinema",
  isSingle: true,
  friends: ["apu", "reaz", "salman", "amir"],
  movies: [
    { name: "no.1", year: 2015 },
    { name: "king khan", year: 2018 },
  ],
  act: function () {
    console.log("acting like devil");
  },
  car: {
    brand: "tesla",
    price: "500000",
    made: 2025,
    manufacturer: {
      name: "tesla",
      ceo: "elon mask",
    },
  },
};

console.log(student);
console.log(student.car);
student.act();
