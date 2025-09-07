const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

let combined = [...sectionA, ...sectionB];

combined.push("Faith");
console.log("All Students: ", combined);


const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
};

let {brand, model, year, owner} = car;
console.log("Car: ", brand, model, `(${year})`);
let {name, age} = owner;
console.log("Owner: ",`${name},`, "Age:", age);



const grades = [75, 80, 90];

let updateGrades = grades.map((n) => n + 5 );
console.log("UpdateGrades:", (updateGrades));
