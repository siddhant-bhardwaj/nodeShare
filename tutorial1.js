/*console.log(__dirname);
console.log(__filename);


setTimeout(()=>{
    console.log(`Hello world`);
},1000);*/

const os = require('os');

// info about current user

const user = os.userInfo();

//method returns the system uptime in seconds

let hrs = os.uptime/3600;

console.log(hrs);


const currentOs = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem : os.freemem()
};

console.log(currentOs);