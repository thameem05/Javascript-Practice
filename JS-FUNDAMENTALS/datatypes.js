//primitive dt

/*
string
number
boolean
bigInt
symbol
undefined
null
*/ 

let studentName = "thameem"
let studentAge=25
let isLoggedIn = true

//array,object,fuction

// console.log(typeof studentName);
// console.log(typeof studentAge);

// console.log(typeof null);

// console.log(typeof isLoggedIn);

let x = "5";
let y = 2;

// console.log(x + y);
// console.log(x - y);

//array

// const car=[bmw,swift,alto,audi]


//obj

let myobj={
    name:"thameem",
    age:20,
}

// console.table(myobj);
// console.log(myobj.name);

myobj.greet1=function(){
    console.log(`this is ${this.name} and i am ${this.age} yrs old`);
    
}
console.log(myobj.greet1());


//function

function mult(a,b)   // when function defines that is parameter
{
    return a*b;
}
let sum1=mult(2,5);  // if call function that pass val is argument
let sum2=mult(4,9)

// console.log(sum1);
// console.log(sum2);


let f=toFahren(25)


function toFahren(celcius){
   return celcius*1.8+32
}

// console.log(f);


let c=toCelcius(88)

function toCelcius(fahr){
    return (5/9)*(fahr-32)
}

// console.log(c);

function sayHello(){
    return "hello"
}

console.log(sayHello() +" " +"world");


function checkAge(age){
    if (age>=18){
        return "eligible"
    }
    else{
        return "not eligible"
    }
}


console.log(checkAge(25));

function che (){
    return "   hi   "
}

console.log(che().toUpperCase().trim().concat("hello"));
