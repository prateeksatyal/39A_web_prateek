export const students = [
    { id: 1, name: "Aayusha", course: "Computing" },
    { id: 2, name: "Sashank", course: "Computing" },
    { id: 3, name: "Aadhar", course: "Computing" },
    { id: 4, name: "Bhagirath", course: "Computing" }
];

let nxtID = 5;

export function generateID(){
    return nxtID++;
}