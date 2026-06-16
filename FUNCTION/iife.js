//  IIFE -- immediate invoked function expression
/* 
iife --- function that executes after it's define. it is used to creates a private scope and avoid polluting the global scope
*/

// syntax -- () => {}()


(function exp1(){             //this is named iife
    console.log(`db connected`);
    
})();   // ;---if it does not put at the end then other function is not work

// it is immediate invoked but it does not know where is context end.that reason ; is put at the end of the function



(()=>{     // this is unnamed iife
    console.log(`db connected two`);
    
})();

((name)=>{
    console.log(`db connected two ${name}`);
    
})("Thameem");

(function  namedFn() {
    console.log(`this is named function`);
    
})();

(()=>{
    console.log(`this is unnamed function`);
    
})()