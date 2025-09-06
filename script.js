const promise= new Promise((resolve,reject)=>{
    let age=Math.floor(Math.random(0,10)*100)

    if(age>=18)
        resolve("yess")
    else
        reject("chle jaa ")

});

const state=
promise.then((op)=>console.log(op)).catch((e)=>console.log(e));
console.log(state)