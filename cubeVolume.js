import { ConsoleReporter } from "jasmine";

//input parameter ... edgeLength in meters
export function cubeVolume(edgeLength) {

    //processing
    let volume = edgeLength ** 3;

    //output
    return volume;
}

if (import.meta.main) {
    let edge = 3;
    console.log(`Cube volume with an edge of ${edge}m is ${cubeVolume(edge)} cubic meters`);
}