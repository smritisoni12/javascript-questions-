
function outest(){
   var a =1;
   function outer(){
     var b =2;
     function inner(){
            console.log(a,b);           
     }
     return inner;
   }
   return outer;
   }
   outest()()();

function A(){
    
    function B(){
     var y = 20;
     function C(){
          console.log(x,y);              
     }
     return C;
    }
    var x = 10;
    return B;
}
let x =100;
var result = A();
result()();

function counter(){
   var count = 0;
   return function increment(){
    count++;
    console.log(count);
   }
}

counter()();

function counter2(){
     var count = 5;
     return function incrementCounter(){
     count++;
     console.log(count);
     }
}

var counter1 = counter2();
counter1();
counter1();

var counter3 = counter2();
counter3();


function Counter(){
    let count = 0;
    this.increment = function(){
     count++;
     console.log(count);
    }
    this.decrement = function(){
    count--;
    console.log(count);
    }
}
var res = new Counter();
res.increment();
res.decrement();


function apple(){
   var p = 10, y =20;
   return function banana(){
      console.log(p);
   }
}

apple()();


// function statement also known as function declaration **

function water(){
  console.log("water is good for health");
}

// function expression **

// water2();  // this will give u an error bcz function expression is not hoisted water2 will be trated as a variable and it will be hoisted but not the function defination so this water2 will be undefined at the time of calling it. so it will give u an error ....
var water2 = function(){
    console.log("water is very essential for our body");
}


var phone  =  function mobile(){
   console.log(" this is a mobile function");
}

// mobile();
 // this will give u an error bcz mobile is not defined in the global scope it is defined in the local scope of phone function so it will give u an error that mobile is not defined. but if we call phone() then it will work fine and it will print "this is a mobile function" bcz phone is defined in the global scope so it will work fine. and it will give u an reference error that mobile is not defined.


 /** function(){
   
 } */ 
 // this will give u an error bcz this is an anonymous function and it is not asigned to any variable or called immediately so it will give u an error that unexpected token function. but if we assign this function to a variable then it will work fine and it will not give u an error.  we give anonymous function to a variable so that we can call it later. and if we call this function immediately then it will work fine and it will not give u an error. this is called IIFE (immediately invoked function experssion) and it is used to create a new scope and avoid polluting the global scope. it is also used to create a private variable and function. it is also used to create a closure. it is also used to create a module pattern. it is also used to create a singleton pattern. it is also used to create a factory pattern. it is also used to create a prototype pattern. it is also used to create a constructor pattern. it is also used to create a class pattern. it is also used to create a mixin pattern. 