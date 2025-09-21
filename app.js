/*const path = require('path');

const filePath = path.join('/writing/', 'text.txt');

console.log(filePath);

const base = path.basename(filePath);
console.log(base);


const absolute = path.resolve(__dirname, 'content', 'text123.txt');

console.log(absolute);*/



/*const {readFileSync, writeFileSync} = require('fs');

const first = readFileSync('./writing/first.txt', 'utf8');
console.log(first);

const add = `Hello my name is Gian!`;

const write = writeFileSync('./writing/new.txt', `${add}\n${first}`, {flag: 'a'});*/


/*const {readFile, writeFile} = require('fs');

readFile('./writing/first.txt', 'utf8', (err,result)=>{
    if(err){
        return;
    }

    else{
        console.log(result);
    }


    const message = 'hello world';

    writeFile('./writing/new2.txt', message, {flag: 'a'}, (err, result)=>{
        if(err){
            console.error(`Error writing file: `,err);
            return;
        }
        console.log(`Written successfully`);
    });

});*/

/*const http = require('http');

const server = http.createServer((req,res)=>{
    
    if(req.url === '/'){
        res.end('Welcome to our home page!');
    }

    if(req.url === '/about'){
        
        res.end('Welcome to about page');
    }

    res.end(
        
        
        `<p>
        <h1>Oops</h1>
        <p>File doesnt exist</p>
        <a href="/">back home</a>
        </p>`);
   
});

server.listen(5000); //5000 is arbitrary
*/


const _ = require('lodash');

const items = [1,[2,[3,[4]]]];
const newItems = _.flattenDeep(items);

console.log(newItems);