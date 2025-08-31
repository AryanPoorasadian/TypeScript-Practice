//interface

interface Animal {
    name:string;
}
interface Animal {
    age:number
}
const cat:Animal = {
    name:"dex",
    age:22
}


//method type in interface

// interface calcuatorType{
//     add(a:number,b:number):number;
// }
// const calcuator:calcuatorType = {
//     add:(a,b)=>a+b,
// }

//Nested Types In Interface
interface Address{
    street:string,
    city:string,
    postCode:number
}
interface User {
    name:string,
    contact:{
        email:string,
        phone?:string
    },
    address:Address
}
const user_new : User = {
    name:"ali",
    contact:{
        email:"aijdaf@gmail.com",
        phone:"09384903300"
    },
    address:{
        street:"azadi",
        city:"tehran",
        postCode:394039
    }
}
//
interface Rectangle {
  height: number,
  width: number
}

interface ColoredRectangle extends Rectangle {
  color: string
}

const coloredRectangle: ColoredRectangle = {
  height: 20,
  width: 10,
  color: "red"
}; 