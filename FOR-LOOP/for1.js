

//  forEach

const number = [1,2,3,4,5,6,7,8,9]

const values = number.forEach( (item)=>{
    // console.log(item);
    
})
//  console.log(values);

// filter

const newNum = [1,2,3,4]

const newN1 = newNum.filter((num)=> num>2)

// console.log(newN1);



const exam1=["bmw","audi","toyota","swift"]

const newExam = exam1.filter ((num) =>num.length<4)

// console.log(newExam);


/*
forEach() is used to iterate through an array and perform an action. It does not return a new array.

map() transforms each element and returns a new array.

filter() returns a new array containing only elements that satisfy a condition.
*/

// reduce

const score=[1,2,3,4]

// const newScore=score.reduce(function (accumulator,currentValue) {
//     console.log(`acc : ${accumulator} and curValue : ${currentValue}`);
    
//     return accumulator + currentValue
// },0)

//using arrow fn

const newScore=score.reduce((accumulator,currentValue)=> (accumulator + currentValue),0)

console.log(newScore);

// find

const scr = [6,12,23,4]

const scr1 = scr.find((num)=>num>4)
// console.log(scr1);



const shopping = [{
    item1 : 'redmi',
    price : 19000
},
{
    item2 :'nokia',
    price : 21500
},
{
    item3:'samsung',
    price:31000
},
]

const newShopping = shopping.reduce((acc,items)=>(acc + items.price),0)

console.log(newShopping);
