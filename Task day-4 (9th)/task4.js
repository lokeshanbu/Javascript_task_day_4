let bln=10000;
let withdrawAmnt=3000;
if(withdrawAmnt<=bln){
    bln=bln-withdrawAmnt;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance :",bln);
}
else{
    console.log("Insufficient Funds");
}