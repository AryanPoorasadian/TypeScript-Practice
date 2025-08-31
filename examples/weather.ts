let temprature = 20;
let isRainy:boolean=false;
let isSunny:boolean=true;
if(temprature > 30 && isSunny){
    console.log(`The weather is warm.`);
}else if (temprature < 30 && !isRainy) {
    console.log(`The weather is nice and rainy.`);
}else if (temprature < 30 && isRainy && isSunny) {
    console.log(`The weather is nice.`);
}else{
    console.log(`The weather is not good, stay at home.`);
    
}