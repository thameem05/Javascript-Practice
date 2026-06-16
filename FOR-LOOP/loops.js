
// for

// for(let i=0;i<=5;i++){
//     console.log(i);
    
// }

//while
// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
    
// }

// do ..while

// let i=0;

// do{
//     console.log(i);
//     i++;
    
// }while(i<=5)

let car=["bmw","audi","toyota","swift"]

let t ="";

for(let i=0;i<car.length;i++){
    t+=car[i] + " ";
    
    // console.log(t);
}



//slice vs splice

let arr1= [1,2,3,4,5]

let arr2=arr1.slice(1,3)
// console.log(arr2);
// console.log(arr1);


let arr3=arr1.splice(0,2)
// console.log(arr3);
// console.log(arr1);


for (let i = 8; i < 10; i++) {
    // console.log(`outer loop value : ${i}`);
    
    for (let j = 1; j < 10; j++) {
        // console.log(i + '*' + j + '=' + i*j);
        
        
    }
    
}


// break and continue

// for (let i = 1; i <= 10; i++) {    // break
//     if (i==5) {
//         console.log("5 is detected");
//         continue
//     }
//     console.log(`outer loop value : ${i}`);

// }


for (let i = 1; i <= 10; i++) {    // continue
    if (i==5) {
        console.log(`5 is detected`);
        continue
    }
    console.log(`outer loop value : ${i}`);

}

