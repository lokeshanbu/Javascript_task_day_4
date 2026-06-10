let m1=80;
let m2=90;
let m3=85;
let m4=70;
let m5=75;
let total=m1+m2+m3+m4+m5;
let percnt=total/5;
console.log("Total :",total);
console.log("Percentage :",percnt);
if(percnt>=90){
    console.log("Grade A+");
}
else if(percnt>=80){
    console.log("Grade A");
}
else if(percnt>=70){
    console.log("Grade B");
}
else if(percnt>=60){
    console.log("Grade C");
}
else{
    console.log("Fail");
}