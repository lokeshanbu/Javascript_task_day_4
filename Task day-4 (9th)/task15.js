let distnc=10;
let fare=0;
if(distnc<=5){
    fare=distnc*20;
}
else{
    fare=(5*20)+((distnc-5)*15);
}
console.log("Fare :",fare);