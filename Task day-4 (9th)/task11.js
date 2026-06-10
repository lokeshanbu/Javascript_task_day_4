let age=22;
let ht=165;
let wt=60;
if(age>=18){
    if(ht>=160){
        if(wt>=55){
            console.log("Selected");
        }
        else{
            console.log("Rejected due to weight");
        }
    }
    else{
        console.log("Rejected due to height");
    }
}
else{
    console.log("Rejected due to age");
}