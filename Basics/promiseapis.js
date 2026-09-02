
const p1 = new Promise((resolve, reject) => {
  //      setTimeout(() => { console.log("p1 is resolved!")}, 3000);
       setTimeout(() => resolve("p1 is resolved!"), 3000);
  });

const p2 = new Promise((resolve, reject) => {
  //      setTimeout(() => {console.log("p2 is resolved!")}, 1000);
  setTimeout(() => resolve("p2 is resolved!"), 5000);
});

const p3 = new Promise((resolve, reject) => {
  //   setTimeout(() => { console.log("p3 is resolved!")}, 2000);
  //      setTimeout(() => resolve("p3 is resolved!"), 2000);
  setTimeout(() => reject("p3 is rejected!"), 2000);
});

Promise.all([p1, p2, p3])
  .then((result) => {
    console.log("all promises are resolved!", result);
  })
  .catch((err) => {
    console.error("error in promises:", err);
  });

Promise.allSettled([p1, p2, p3])
  .then((result) => {
    console.log(" all promises are settled!", result);
  })
  .catch((err) => {
    console.error("error in promises:", err);
  });

Promise.race([p1, p2, p3])
  .then((result) => {
    console.log(" first settled promise is:", result);
  })
  .catch((err) => {
    console.error(" error in promises:", err);
  });

Promise.any([p1, p2, p3])
  .then((result) => {
    console.log(" first resolved promise is:", result);
  })
  .catch((err) => {
    console.error(" error in promises:", err);
  });

const p4 = new Promise((resolve, reject) => {
  //      setTimeout(() => { console.log("p1 is resolved!")}, 3000);
  setTimeout(() => reject("p4 is rejected!"), 3000);
});

const p5 = new Promise((resolve, reject) => {
  //      setTimeout(() => {console.log("p2 is resolved!")}, 1000);
  setTimeout(() => reject("p5 is rejected!"), 5000);
});

const p6 = new Promise((resolve, reject) => {
  //   setTimeout(() => { console.log("p3 is resolved!")}, 2000);
  //      setTimeout(() => resolve("p3 is resolved!"), 2000);

  setTimeout(() => reject("p6 is rejected!"), 2000);
});

Promise.any([p4, p5, p6])
  .then((result) => {
    console.log(" first resolved promise is:", result);
  })
  .catch((err) => {
    console.error(" error in promises:", err);
    console.error("AggregateError:", err.errors);
    console.error("AggregateError:", err.errors[1]);
  });  

  // it will return AggregateError: all promises were rejected ! 

