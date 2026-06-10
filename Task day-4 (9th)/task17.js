let passwordLength=8;
if(passwordLength<6){
    console.log("Weak");
}
else if(passwordLength<=8){
    console.log("Medium");
}
else{
    console.log("Strong");
}