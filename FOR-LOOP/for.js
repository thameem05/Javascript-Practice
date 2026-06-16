// for of loop

let a = [1,2,3,4,5]

for (const num of a) {
    // console.log(num);
    
}

let string = "Thameem"

for (const str of string) {
    // console.log(str);
    
}

const map = new Map()

map.set('IN','india')
map.set('USA','united state of america')
map.set('UN','united kingdom')

// console.log(map);

for (const [key,val] of map) {
    // console.log(key,':-',val);
    
}



// for in loop

const myObject={
    js:'javascript',
    cpp:'c++',
    css:'cascading style sheet',
}

for (const key in myObject) {
   
    // console.log(key);
    // console.log(myObject[key]);
    console.log(`${key} is shortcut of ${myObject[key]}`);
    
}


const programming=["c++","python","js","java"]

for (const key in programming) {
    console.log(key);
    // console.log(programming[key]);
    
    
}
