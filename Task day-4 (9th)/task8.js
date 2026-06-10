let workingDays=30;
let presentDays=25;
let attdn=(presentDays/workingDays)*100;
console.log("Attendance Percentage :",attdn);
if(attdn>=75){
    console.log("Eligible");
}
else{
    console.log("Not Eligible");
}