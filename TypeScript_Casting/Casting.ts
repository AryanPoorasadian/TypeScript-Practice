//TypeScript Casting _ TypeScript Assertion
let someValue:unknown = " این یک رشته است";
let strLength:number = (someValue as string).length;
// or
let strLength2:number = (<string>someValue).length;
console.log(strLength2);

