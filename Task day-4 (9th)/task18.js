let sal=40000;
let exp=4;
let bonus=0;
if(exp>=0 && exp<=2){
    bonus=sal*5/100;
}
else if(exp<=5){
    bonus=sal*10/100;
}
else{
    bonus=sal*20/100;
}
console.log("Bonus :",bonus);