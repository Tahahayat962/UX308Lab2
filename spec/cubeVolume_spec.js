import { cubeVolume } from "../cubeVolume.js";

describe("testing cube volume calculation", function(){
    it("calculates volume for edge length of 1 meter", function(){
        let result = cubeVolume(1);
        expect(result).toBe(1);
    });
    it("calculates volume for edge length of 2 meters", function(){
        let result = cubeVolume(2);
        expect(result).toBe(8);
    });
    it("calculates volume for edge length of 3 meter", function(){
        let result = cubeVolume(3);
        expect(result).toBe(27);
    });
});