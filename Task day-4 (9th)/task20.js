let degreeCompleted=true;
let communication="Good";
let technicalScore=75;
if(degreeCompleted){
    if(communication==="Good"){
        if(technicalScore>=70){
            console.log("Selected");
        }
        else{
            console.log("Rejected due to Technical Score");
        }
    }
    else{
        console.log("Rejected due to Communication");
    }
}
else{
    console.log("Rejected due to Degree not Completed");
}