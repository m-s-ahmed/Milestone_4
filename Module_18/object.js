const employee = [
  { name: "md sajid ahmed", designation: "developer", salary: 200000 },
  { name: "ahmed", designation: "developer", salary: 280000 },
  { name: "SMRafiur Rahman", designation: "dm", salary: 250000 },
];
console.log(employee);
console.log(employee[2]);

employee[2].name = "abcdef";
console.log(employee[2]);

for (const emp of employee) {
  const person = emp;
  const personInfo = person.name + ";" + person.salary;
  console.log(personInfo);
}
