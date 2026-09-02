async function getData(){
    return "namaste"
}
 

// const dataPromise = Promise.resolve("namaste");
const dataPromise = getData();
console.log(dataPromise);      
dataPromise.then((res) => console.log(res));    
// see if we pass string or any data type value then the async function always wraps that value in a promise and gives a promise in return


const pro1 = new Promise((resolve, reject)=>{
       return resolve(" resolved promise value !!");
});

async function getData1(){
       return pro1;
}

const dataPromise1 = getData1();
pro1.then((result) => console.log(result));



const pro2 = new Promise((resolve, reject)  => {
       return resolve("resolved promise!!");
});

async function handleAsyncFunction() {
      const val1 =  await pro2;
      console.log(val1);
}

handleAsyncFunction();

const pro3 = new Promise((resolve, reject) => {
       setTimeout(() => {
              resolve(" resolving promise ...")
       }, 10000);
})

async function handleAsyncFunction2(){
        const val2 = await pro3;
        console.log(val2);
}

handleAsyncFunction2();


const pro4 = new Promise((resolve, reject) => {
       setTimeout(() => {
              resolve(" resolving promise1 ...")
       }, 10000);
})

function getData2(){
 pro4.then((rec) => console.log(rec));  // js engine will not wait here for resolve the promise it will run the nxt line and print the console ...  and after the promise will resolve then the value which is come from promise it will print after the returning value of promise ...
 console.log("Namaste javascript !!");
  }

  getData2();


const pro5 = new Promise((resolve, reject) => {
       setTimeout(() => {
              resolve(" resolving promise1 ...")
       }, 10000);
})

async function handleAsyncFunction3(){
       console.log("hello world!!")
        const val3 = await pro5;
        console.log("Namaste javascript 2");
        console.log(val3);
}
handleAsyncFunction3(); 
 // here js engine will wait when the case of  async function will wait for the both console until the promise resolve nothing will print when promise resolved then both console with print simultaneously !!! 

const pro6 = new Promise((resolve, reject) => {
       setTimeout(() => {
              resolve(" printing the result ruko bhai !!");
       },10000);
});

async function handleAsyncFunction4() {
     const val4 = await pro6;
     console.log("Namaste javascript 3");
     console.log(val4);
}
handleAsyncFunction4();

async function handleAsyncFunction5() {
       const val5 = await pro6;
       console.log("Namaste Javascript!! ");
       console.log(val5);
       
}
handleAsyncFunction5();



const pro7 = new Promise((resolve, reject) => {
       setTimeout(() => {
              resolve(" resolving promise bro ...")
       }, 10000);     
});

async function handleAsyncFunction6(params) {
       const val6 = await pro7;
       console.log("Namaste javascipt !!!!");
       console.log(val6);
};

handleAsyncFunction6();

const pro8 = new Promise((resolve, reject) => {
       setTimeout(() => {
              resolve(" resolving promise bro yrrr ...")
       }, 5000);     
});

async function handleAsyncFunction7(params) {
       const val7 = await pro8;
       console.log("Namaste javascipt !!!!");
       console.log(val7);
};
handleAsyncFunction7();

/**The key concept

await means:

"Pause THIS async function until this Promise settles."

It does NOT mean:

"Pause the entire JavaScript program."

That's why handleAsyncFunction6() can be waiting for 10 seconds while handleAsyncFunction7() is allowed to finish after 5 seconds. */



const pro9 = new Promise((resolve, reject) => {
       setTimeout(() => {
              resolve(" resolving promise bro yrr...")
       }, 10000);     
});

const pro10 = new Promise((resolve, reject) => {
       setTimeout(() => {
              resolve(" resolving promise bro ...")
       }, 5000);     
});

async function handleAsyncFunction9(params) {
       const val8 = await pro9;
       console.log("Namaste javascipt !!!!");
       console.log(val8);

       const val9 = await pro10;
       console.log("Namaste javascipt !!!!");
       console.log(val9);
};
handleAsyncFunction9();  // here both values will print after the 10 sec first will wait for 10 sec's value okay

/** ***********************   */
// here but if we chnaged the timing like first promise timing will less than second one then first will print before the second okay ... 



/**                    WEB COMMUNICATION
                           │
              ┌────────────┴────────────┐
              ↓                         ↓
            HTTP                     REST API
              │                         │
              ↓                         ↓
           fetch()                  API design
              │
              ↓
           Promise
              │
              ↓
        async / await
              │
              ↓
     Event Loop / Microtasks
              │
              ↓
       Response / JSON
              │
              ↓
     Methods / Headers / Body
              │
              ↓
       Status / Errors
              │
              ↓
       CORS / Cookies
              │
              ↓
       Authentication
              │
              ↓
       Abort / Caching
              │
              ↓
        React API calls
              │
              ↓
          RTK Query */

          /**fetch()
  ↓
HTTP request starts
  ↓
Promise<Response>
  ↓
await suspends this async function
  ↓
browser handles network
  ↓
server responds
  ↓
Promise fulfilled
  ↓
Response object
  ↓
response.ok
  ↓
response.json()
  ↓
another Promise
  ↓
JSON parsed
  ↓
JavaScript object/array */