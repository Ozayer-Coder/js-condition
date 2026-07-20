/**
 * binary--> 2
 * ternary ---> 3
*/


const age = 20;
// if(age >= 18) {
//     console.log("pleace vote");
// }
// else {
//     console.log("aro boro how")
// }

// age >= 18 ? console.log("Please Vote") : console.log("Grow up kid") 


let price = 500;
const isLeader = true;

// if (isLeader){
//     price = 0;
// }
// else {
//     price = price + 100;
// }
// console.log("Price is: " , price);

price = isLeader ? 0 : price+100;
console.log("Price now: " , price);