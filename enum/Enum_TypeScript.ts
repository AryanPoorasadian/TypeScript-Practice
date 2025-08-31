//Numeric Enums
// enum Directions{
//     // up,
//     // donw,
//     // right,
//     // left
//     up=1,
//     donw=2,
//     right=3,
//     left=4
// }
// let myDirections:Directions=Directions.up;
// console.log(myDirections);
// console.log(Directions[0]);


//String Enums
enum Directions{
    up="UP",
    donw="DONW",
    right="RIGHT",
    left="LEFT"
}
// console.log(Directions.up);
// console.log(Directions.right);

enum Roles{
    user="USER",
    admin="ADMIN"
}
const user1={
    name:"Aryan",
    age:21,
    role:Roles.user
};
// console.log(user1);


