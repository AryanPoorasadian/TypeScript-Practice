type ID = string | number;
let id: ID;
id = "32";
id = 32;
//id=true; //error //Type 'boolean' is not assignable to type 'string | number'.ts(2322)

//

function greet(name: string | undefined | null) {
  if (name) {
    return `Hello ${name}`;
  }
  return `Hello`;
}
greet(undefined);
greet("Aryan");

//

type DirectionByUnion = "UP" | "DOWN";
let direction: DirectionByUnion;
direction = "UP";

// TypeGuard

function PrintId(id: ID) {

  if(typeof id === "string"){
    console.log(`ID : ${id.toUpperCase()}`);
  }
  if (typeof id === "number") {
      console.log(`ID : ${id.toFixed(0)}`);
  }
}
