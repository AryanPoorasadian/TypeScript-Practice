let productPrice:number=15000000;
let discountPercentage:number=20;
let isDiscountAvailable=true;
let finalPrice:number;
if (isDiscountAvailable) {
    finalPrice = productPrice - (productPrice * discountPercentage) / 100
}else{
    finalPrice = productPrice;
}
console.log(`Final price after applying discount :${finalPrice} toman`);
