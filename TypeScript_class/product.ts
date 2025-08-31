class product{
  id:number;
  name:string;
  price:number;
  isAnailable:boolean=true;
  tags:string[]=[];

  constructor(id:number,name:string,price:number){
    this.id=id;
    this.name=name;
    this.price=price
  }
}
const product1=new product(1,"laptop",120000);
product1.tags.push("Gadget","tachnology");
