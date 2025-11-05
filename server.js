const http = require ('http');


//creating  a simple server

const server= http.createServer ((req,res) =>{
//setting up a response header 

res.writeHead(200,{'Content-Type':'text/plain'});

//writing a response to the client
 res.end('this is my first node js server');
});

//starting the server on port 3000

server.listen(1000,()=>{
console.log('Server is running on http://localhost:1000')
});