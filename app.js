const myPromise = new Promise((resolve, reject) => {
 resolve("Success!");
});

myPromise.then((result) => {
 console.log(result);
}).catch((error) => {
 console.log(error);
});