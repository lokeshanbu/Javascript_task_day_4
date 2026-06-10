let sal=30000;
let hike=0;
if(sal<20000){
    hike=sal*20/100;
}
else if(sal<=50000){
    hike=sal*10/100;
}
else{
    hike=sal*5/100;
}
let newSal=sal+hike;
console.log("Old Salary :",sal);
console.log("New Salary :",newSal);