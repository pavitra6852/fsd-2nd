console.log("====== Synchronous start ======");
for(let i=1; i<=10; i++){
    console.log(`(${i})`);
}
console.log("====== Synchronous end ======");

console.log("====== Asynchronous start ======");
setTimeout(() => {
    console.log("Timeout");
}, 10000);
console.log("====== Asynchronous end ======");