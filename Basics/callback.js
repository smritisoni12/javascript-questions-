
// getUsers(function(user){
//        getOrders(user.id, function(orders){
//               getPayments(orders[0].id, function(payment){
//                      sendConfirmation(payment, function(result){
//                             console.log("done!");
//                      });
//               });
//        });
// });

/**  getUser
↓
getOrders
   ↓
   getPayment
      ↓
      sendConfirmation
         ↓
         Done*/  


 /** step1(() => {
        step2(() => {
          step3(() => {
             step4(() => {
                 step5(() => {
                     step6(() => {
                        // 
                    });
                });
            });
        });
    });
});              */


// ****************  Promises means my own promise ...........

const cart = ["kurta", "pajama", "t-shirt"];
 createOrder(cart).then(function(orderId){
   console.log(orderId);
})
.catch(function(err){
       console.log(err.message);
})

function createOrder(order){
       const pr = new Promise(function(resolve, reject){
              if(!validationCart){
               const err = new Error('cart is not valid!');
                     reject();
              }

              const orderId = "7905335500";
              if(orderId){
                     setTimeout(function(){
                            resolve(orderId);
                     }, 5000)
              }
       });
       return pr;
}



function validationCart(){
   return true;
}