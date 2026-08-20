console.log('value of age is:' , age);
var age = 20;
console.log('value of age is:' , age);  // execution phase => 1. memory phase/creation phase 2. code phase 

// first here create a memory phase where the age is undefined bcz in memory phase never gives the actual value for any variable here only the initial value we is given which is undefined ok after the memory phase there will be a code phase where we the value is assign to the particular variable  so basically there were two phase in global execution context first is memory phase and second is code phase 

// aayu = 100;
// console.log('the age is 1 :', aayu);
let aayu = 30;
console.log('the age is :2 ', age);  // here we are using the age varibale before its initialization okay so we are trying to do apply hoisting with the let but when we are trying the hoisting in let then it will give us TDZ means it is called temporal dead zone so basically if we are trying to access to those variable which is not declare till now then they will give us tdz okay 

myFun();
var myFun = function (){
       console.log("first");
}
myFun();

function myFun (){
   console.log("second");
}
myFun();

// first in memory phase the value of this myFun is func body and after that the value of this variable will be overlap which is second 

var variable = 10;

(()=>{
       console.log(variable);
       variable=20;
       console.log(variable);
})
(); // this is IIFE 
console.log(variable);
var variable = 30;

foo=30;
console.log("the value :", foo);
var foo=100;
console.log('the value of :', foo);

// var hoisting does NOT mean foo becomes 100 immediately. It only means the declaration foo exists in memory. The value 100 is assigned only when execution reaches that line.
// var foo is hoisted as undefined during the memory phase, but foo = 100 happens only when execution reaches that line.
// Therefore, foo = 30 runs first → prints 30; then foo = 100 runs → prints 100..

variabl = 10;
(() =>{
       foe = 100
       console.log(variabl);
       var foe = 100;
       variabl = 20;
       console.log(variabl);
})();

// console.log(foe);
console.log(variabl);
var variable = 30;

// here the answer will be not defined foe bcz in the memory phase the value of the variabl is undefined and when we after this in a creation phase the value of this variabl will be 10 and after this assigned value there will be two phase in a code phase for this iife function first one is memory where the foe is declare and the value will be foe is firstly - 100 after this 100 and when we go out from this fun the two phase which was created for this fun which will erase and the value of foe will be not defined 
// **** foe is function-scoped, so it cannot be accessed outside the IIFE. Therefore, accessing it outside gives ReferenceError, not undefined.****

// for(var i=0; i<10; i++){
//       setTimeout(() => console.log(i), 0)
// }

// for(let i=0; i<10; i++){
//        setTimeout(() => console.log(i), 0);
// }


// setTimeout is asynchronous, so its callback runs after the loop finishes.
// With var, there is one shared i variable for the whole loop.
// The loop finishes, so that shared i becomes 10.
// All callbacks then read that same i → 10 10 10 ....
// With let, JavaScript creates a new i binding for each loop iteration.
// Each callback's closure keeps access to its own iteration's i.
// So callbacks see 0, 1, 2, ... 9, even though they execute later.
// Timing is the same for var and let; the difference is how i is scoped/bound.


// let suppose for the var the settimeout is in web api for the 10 times and when the loop finishes it starts to do print amd it print 10 - 10 times okay 
// 


var fullName = "Smriti soni";
var obj = {
            fullName: "hacked full name",
            prop: {
              fullName: "inside prop",
              getFullname : function (){
                     return this.fullName;  // inside prop
              } ,           
              },

              getFullname : function(){
                     return this.fullName;   // hacked full name 
              },

              getFullnameV2: () => this.fullName,  // this will refer to a global object or window bcz if we do
               getFullnameV2 : () => console.log(this),

               getFullnameV2: function(){ console.log(this)},
              
              // getFullnameV3 : (function (){
              //   return this.fullName;
              // })(),

              getFullNameV3: (function () {
                     return "Piyush Garg New";
                 })(),

                 // now it works because the IIFE returns a string. The important thing is that getFullNameV3 still is not a function. That returned value is assigned to the property
                 //   obj = {  getFullNameV3: "Piyush Garg New" }
              //    obj = {  getFullNameV3: function () {} }  not this okay ! 

            }; 
            
            
            // {What does this function return? => this.fullname || But this function is not being called as obj.getFullNameV3(). It is being called directly:} 

   
             
console.log(obj.prop.getFullname());
console.log(obj.getFullname());
console.log(obj.getFullnameV2());
// console.log(obj.getFullnameV3());

const smriti = {
                     name: "smriti soni",
                     sayName: function(){
                            console.log(this.name);
                     }
                    }

 const jhon = {
                name : "john doe",
                sayName: function(){
                     console.log(this.name);
                },
                };


  function sayMyName(){
          console.log(this);
  }
//   sayMyName();

              //   jhon.sayName.call(smriti); // here we give it the smriti object context so it prints smrti soninot the john object 
                jhon.sayName();
                jhon.sayName.bind(jhon);   // so we use bind then it will give us the newfun but not in call case okay 



  const prateek = {
           name: "prateek soni",
           sayHisname: function(){
              console.log(this.name);
           }

  }
  setTimeout(prateek.sayHisname, 3*1000);  // here undefined happens bcz settimeout is execute differently and it will not remember bcz at that time the exexcution context was finished so the value of it's sayHisname so it gives us the undefined ...

  setTimeout(prateek.sayHisname.bind(prateek), 3*1000);  // and if we are giving the bind so it will bind with the prateek object context ! 
// bind() creates a new function whose this is permanently set to prateek.
  setTimeout(() => prateek.sayHisname(), 3*1000);

  const objec = { 
       height: 30,
  };

  console.log(objec.height);
  delete objec.height;

  console.log(objec.height);

  // **************

  const rabbit = Object.create ({
                   eat: "carrot",
  })
  console.log(rabbit.eat);

  // here when we 


  delete rabbit.eat;
  console.log(rabbit.eat); // when we craete object using Object.create the it will not fill and gives us {} the real object it add this property in prototype not the real object 