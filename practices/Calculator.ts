let number1:number = 10;
let number2:number = 5;
let operator:string = "/";
if (operator === "+") {
    let sum:number = number1 + number2;
    console.log(`The sum is : ${sum}`);
}else if (operator === "-"){
    let difference:number = number1 - number2;
    console.log(`The difference is : ${difference}`);
}else if (operator === "*"){
    let product:number = number1 * number2;
    console.log(`The product is : ${product}`);
}else if (operator === "/"){
    let quotient:number = number1 / number2;
    console.log(`The quotient is : ${quotient}`);
}
