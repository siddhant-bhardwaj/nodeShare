const names = require('./4-names');
const sayHi = require('./5-utils');

let name1;
let name2;
let name3;

name1,name2,name3 = names;

sayHi(names.name2);
sayHi(name1);
sayHi(name3);


const obj = require('./objects');
sayHi(obj.name);

require('./mind-grenade');