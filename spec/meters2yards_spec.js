import { meters2yards } from "../meters2yards.js"

describe("converting meters to yards", function(){
    it("tests for conversion of 1 meter", function(){
        let oneMeter = meters2yards(1);
        expect(oneMeter).toBeCloseTo(1.09361);
    });
    it("tests for conversion of 10 meters", function(){
        let tenMeters = meters2yards(10);
        expect(tenMeters).toBeCloseTo(10.9361);
    });
    it("tests for conversion of 0 meters", function(){
        let zeroMeters = meters2yards(0);
        expect(zeroMeters).toBeCloseTo(0);
    });
});