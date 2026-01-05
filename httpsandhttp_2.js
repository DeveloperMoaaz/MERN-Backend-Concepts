//HTTP is a protocol used for communication between client and server
//through request and response.
//HTTPS is the secure version of HTTP that
//encrypts data using SSL/TLS to protect sensitive information.

// There is a pre installed package in node
const http = require('http');

//To create a Server
const server = http.createServer(function(req, res)
{
res.end("Server Created")
}
)
server.listen(3000, ()=>{
    console.log('Port Forwaded on 3000 adress')
})