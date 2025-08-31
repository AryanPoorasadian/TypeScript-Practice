let height:number = 1.75;
let weight:number = 90;
let BMI:number = weight / (height * height);
console.log(`Your BMI is : ${BMI}`);
if (BMI < 18.5) {
    console.log("You are underweight.");
} else if (BMI >= 18.5 && BMI < 24.9) {
    console.log("You have a normal weight.");
} else {
    console.log("You are overweight.");
}