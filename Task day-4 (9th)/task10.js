let foodCost=2500;
let discount=0;
if(foodCost>2000){
    discount=foodCost*10/100;
}
let finalBill=foodCost-discount;
console.log("Final Bill :",finalBill);