const birthYear = 2000;
const age = new Date().getFullYear() - birthYear;
let  isChild = age  >= 0 && age <= 10;
  let isTeenager = age >= 11 && age <= 17;
  let isAdult = age >=18;
  console.log("You are a child: " + isChild);
  console.log("You are a teenager: " + isTeenager);
  console.log("You are an adult: " + isAdult);


