
 /** 
 * 
 Cart
 ↓
createOrder()
 ↓
orderId
 ↓
proceedToPayment(orderId)
 ↓
paymentInfo
 ↓
showOrderSummary(paymentInfo)
 ↓
summary
 ↓
updateWallet(summary)
 ↓
walletInfo
               */

const cart = ["shoes", "jeans pants", "westen dress", "co-ords sets"];

createOrder(cart)
.then(function(orderId){
     console.log("order id:", orderId);
     return proceedToPayment(orderId);
})
.then(function(paymentInfo){
       console.log("payment successful!", paymentInfo)
       return showOrderSummary(paymentInfo)
})
.then(function(orderSummary){
       console.log(" order confirmed successful !", orderSummary)
       return updateWallet(orderSummary)
})
.then(function(walletInfo){
       console.log(" update wallet :", walletInfo);
})

.catch(function(err){
     console.log(err.message)
});



function createOrder (cart){
       const promise1 = new Promise(function(resolve, reject){

             setTimeout(function(){
              if(cart.length === 0){
                 const err = new Error("cart is empty!")
                 reject(err);
                 return;
              }
              const orderId = "ABC123@879";
              resolve(orderId);
             }, 5000)      
       });

       return promise1;
}

function proceedToPayment(orderId){
       return new Promise(function(resolve, reject){
              console.log(" processing payment .....");

              setTimeout(function(){
                     const paymentInfo = {
                            orderId :orderId ,
                            paymentId: "ABCD@1223",
                            amount: 30000,
                            status: "success"
                     }
                     resolve(paymentInfo);
              }, 5000)
       });
};

function showOrderSummary (paymentInfo){
       return new Promise(function(resolve, reject){
              console.log(" creating order summary .....");

              setTimeout(function(){
                   const orderSummary = {
                            orderId: paymentInfo.orderId,
                            amount: paymentInfo.amount,
                            status: " order Confirmed !"
                     }
                     resolve(orderSummary);
              }, 5000)
       });

};

function updateWallet(orderSummary){
       return new Promise(function(resolve, reject){
              console.log(" updating wallet ....");

              setTimeout(function(){
                     const walletInfo = {
                          orderId: orderSummary.orderId,
                           remainAmount: 50000,
                           status: " wallet update successfully !"
                     }
                     resolve(walletInfo);
              }, 5000)

       });
};


