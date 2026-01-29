//input parameter...temperature in celsius
export function clothingSuggestion(temperature) {

    //processing
    let suggestion;

    if(temperature <0) {
        suggestion = "Wear a warm, heavy coat";
    } else if(temperature <10) {
        suggestion = "Wear a jacket";
    } else if(temperature <20) {
        suggestion = "Wear a hoodie or a sweater";
    } else {
        suggestion = "Wear a T-shirt";
    }


//output
return suggestion;

}

if (import.meta.main) {
    console.log(`At -5ºC, ${clothingSuggestion(-5)}`);
    console.log(`At 8ºC, ${clothingSuggestion(8)}`);
    console.log(`At 15ºC, ${clothingSuggestion(15)}`);
    console.log(`At 25ºC, ${clothingSuggestion(25)}`);
}