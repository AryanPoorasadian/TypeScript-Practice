class userProfile{
  userName:string;
  email:string;
  bio?:string;
  age?:number;

  constructor(userName:string,email:string){
    this.userName=userName;
    this.email=email
  }
}
const user1 = new userProfile ("Aryan_asadi","aryanasadian@gmail.com");
user1.age=21;
user1.bio="I am ready."
console.log(user1);


