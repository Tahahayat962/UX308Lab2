//input parameter...meters
export function meters2yards(meters){
    //processing
    let yards = meters * 1.09361;
    //output
    return(yards);
}

if (import.meta.main) {
    console.log(`meters2yards(10) returns ${meters2yards(10)}`);
    console.log(`meters2yards(0) returns ${meters2yards(0)}`);
}