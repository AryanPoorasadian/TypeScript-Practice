//Object Types Simple
// let student : {name:string, age:number}={name:"Aryan",age:21};


// Object Types Using Type
// type studentTypes = {name:string , lastName:string , age:number};
// let user1_class1:studentTypes = {name:"Aryan",lastName:"poorasadian",age:21};
// console.log(user1_class1);


//Object Types Using Interface 
// interface person  {
//     name:string;
//     age:number;
// }
// let student:person={name:"Aryan",age:21};
// console.log(student);


//Optional Properties
// type product = {id:number , name:string , price:number , description?:string , discount?:number};


//

// type userContent={readonly id : number , name:string , email:string};
// const user69:userContent = {
//     id:69,
//     name:"Aryan",
//     email:"Aryan@gmail.com"
// }
// user69.email="AryanP@gamil.com"
// user69.id=345;  //error


//index Signatures
// interface stringDic{
//     [key:string]:string
// }
// const color:stringDic={
//     reg:"#545dtf",
//     blue:"#4442d",
//     black:"#432dd"
// };

// interface NumericDic{
//     [index:string]:number;
// }
// const NumberUser:NumericDic={
//     "ali":35,
//     "aryan":345
// }
// NumberUser["aryan"]=23;
// console.log(NumberUser);
