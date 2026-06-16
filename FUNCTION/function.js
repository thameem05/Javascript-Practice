function usernameLoggedIn(username){
    if (username === undefined){
        return `please enter a name`
    }
    return `${username} now just loggedIn`
}

console.log(usernameLoggedIn("Thameem"));


//  using spread operator in function

function numbers(...num1){
    return num1
}
console.log(numbers(100,200,300));


// object using in function  //two types of decleration

const myObj1={
    name:"Thameem",
    age:21,
}

function handleObj (anyobject){
    console.log(`this is ${anyobject.name}, ${anyobject.age} yrs old.`);
    
}
// handleObj(myObj1)

handleObj({
    name:"Thameem",
    age:20,
})


// array using in function  //two types of decleration

const newArray = [20,34,24,345]

function arr1(getArray){
    return getArray[2]
}

// console.log(arr1(newArray));
console.log(arr1([30,40,49,45]));

// arr0w function
// = () =>

/*
  if you use curly baracket , return keyword is compulsory

  if you use paranthesis, don't write return keyword
*/ 

const newExp = (num11,nun22) => {
    return num11+nun22   //this is explicity return
     
}
console.log(newExp(14,2));


//  implicity return

// const newExp1 = (n1,n2) => n1+n2

const newExp1 = (n1,n2) => (n1+n2)

console.log(newExp1(22,4));

const ex = (name) => (console.log(name))
ex("thameem-ahmed")


const num1 = (num)=> (console.log(num));

num1([1,2,3,4])

function numEx (...n8){
    return n8
}
console.log(numEx(1,2,34,4))


// Set Interval

const Time = setInterval(function(){
    console.log("hello");
    if(Time >5){
        clearInterval(Time)
    }
    
},1000)
