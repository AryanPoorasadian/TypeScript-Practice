function mUltiPly(x: number, y: number): number {
  return x * y;
}
const result = mUltiPly(9, 4);
console.log(result);

//

function hello(name: string): string {
  return "Hello" + name;
}
const helloUser = hello(" ali");
console.log(helloUser);

//

function logMessage(Message: string): void {
  console.log(Message);
}
const showAlert = (Message: string): void => {
  alert(Message);
};

//

let grret: (name: string) => string;
// grret = function (name:string) : string {
//     return "Hello" + name;
// }
grret = (name: string): string => {
  return "Hello" + name;
};
const user343 = grret(" ALi");
console.log(user343);

//

type MathFunction = (x: number, y: number) => number;
const add: MathFunction = (x, y) => x + y;
const substract: MathFunction = (z, d) => z - d;

//

interface Calculator {
  add: (x: number, y: number) => number;
  substract: (x: number, y: number) => number;
  mUltiPly(x: number, y: number): number;
  divide(x: number, y: number): number;
}
const myCalculator: Calculator = {
  add: (x, y) => x + y,
  substract: (x, y) => x - y,
  mUltiPly: (x, y) => x * y,
  divide: (x, y) => x / y,
};
console.log(myCalculator.add(34,43));
console.log(myCalculator.substract(34,43));
console.log(myCalculator.mUltiPly(34,43));
console.log(myCalculator.divide(34,43));

//


function buildName(firstName:string = "Anonymous",lastName?:string):string {
    if (lastName) {
        return firstName + " " + lastName;
    }
    return firstName;
}
