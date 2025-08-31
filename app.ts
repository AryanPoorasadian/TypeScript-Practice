//ACCESS MODIFIERS

//PUBLIC
class person{
  public name:string;
  age:number;
  constructor(name:string,age:number){
    this.name=name;
    this.age=age;
  }
  public seyHello(){
    console.log(`My name: ${this.name}, My age: ${this.age}`);
  }
}
const student = new person ("Aryan",21);
student.name="Arash";
student.age=26;
student.seyHello();
console.log(student);



//PRIVATE
class BankAccount{
 public accountNumber : string;
 private balance : number;

 constructor(accountNumber:string , initialBalance:number){
  this.accountNumber=accountNumber;
  this.balance=initialBalance;
 }
 public deposit(amount:number){
  if (amount>0) {
    this.balance += amount;
    console.log(amount + " Deposit");
  }
 }
 public getbalance():number{
  return this.balance;
 }
}
const account = new BankAccount("1234",1000);
console.log(account.accountNumber);
account.deposit(500);
console.log(account.getbalance());

