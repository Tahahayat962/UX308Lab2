import { clothingSuggestion } from "../clothingSuggestion.js";

describe("it suggests clothing based on temperature", function(){
    it("suggests a warm and heavy coat for freezing temperatures", function(){
        let result = clothingSuggestion(-5);
        expect(result).toBe("Wear a warm, heavy coat");
    });
    it("suggests a jacket for cold temperatures", function(){
        let result = clothingSuggestion(8);
        expect(result).toBe("Wear a jacket");
    });
    it("suggests a hoodie or a sweater for breezy temperatures", function(){
        let result = clothingSuggestion(15);
        expect(result).toBe("Wear a hoodie or a sweater");
    });
    it("suggests a T-shirt for warm temperatures", function(){
        let result = clothingSuggestion(25);
        expect(result).toBe("Wear a T-shirt");
    });
});