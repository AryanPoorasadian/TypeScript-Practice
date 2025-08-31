let person : [string , number] = ["rez",233];
// console.log(person[1]);
// console.log(person[0]);



//نوشتن کد تمیز در صورت زیاد بودن کد
type coordinates=[number,string];

let location1:coordinates = [23,"a"];
let location2:coordinates;
let location3:coordinates;
let location4:coordinates;
let location5:coordinates;
let location6:coordinates;


//اگه بخواییم مثل قبل بنویسیم اینگونه میشه
let user : [string,number,boolean];
let user1 : [string,number,boolean];
let user2: [string,number,boolean];


//تمرین
type coordinates2=[number,number];
let tehranLocation:coordinates2=[23.43,45.675]


//tuples Limitations
let pair:[string,number]=["aryan",21];
// pair =["alo",34,true]  //error
// pair[0]=23; //error



//Optional Tuples

type family=[string,number,true?]

let oldBoy:family=["Aryan",21,true];
let lastBoy:family=["Arash",26];
console.log(`my name is: ${oldBoy[0]}, age: ${oldBoy[1]}, im male: ${oldBoy[2]} `);








//Rest Operator in Tuple
type user3=[string,...number[]];
let Aryan:user3=["pooorasadian",939,480,7700]
console.log(Aryan[3]);




//ReadOnly Tuples
type point= readonly [number,number];
let users:point=[23,34];

// users[0]=34;  //error