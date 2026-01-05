const express = require('express')
//              require is requirig or importing all usages or capabilities of express
//              express variable, which is turned into a function automatically and can be 
//              called by (), express() or any varName()

const app = express()
//          Now this Express fuction is stored in another Variable, usually termed app
//          it is a basically a universal app of express js server (body) and operations
//          will be performed on it


 //                          MIDDLWARE
// Middlewares in backend are placed before routes, if we want anywork to be done before routes 
// then middlewares are responsible for that
//  Middlewares are defines as:
                              app.use(function(req, res, next){
                             console.log( "middleware executed",req.method, req.url)
                             next()
                              });


app.get('/', (req, res)=>{
// .get is getting the routes or anything which is passed in '', in order to work on app

//         , (request Handler)=>{} This is a call back func which will handle request and respose
     res.send('Express Server Here')
//   res.send is basically what  respose to show on the route
})

// Similarly to create and display data on multiple routes:
app.get('/profile',  (req, res)=>{
    res.send('Profile Page is Here')
})


//Route that throws error
app.get('/error', (req, res, next)=>{
     const err = new Error("This is a test error")
  next(err);
})



// Error-handling middleware
app.use((err, req, res, next) => {
  console.log("Error caught:", err.message);
  res.status(500).send("Something broke!");
});


// Below Code is actually forwading a port to run the server
app.listen(4000, ()=>{
    console.log("Express Server Port is Running")
})

    // Routing in Express Server:
 //   By default domain route is always ('/')
 // Above codes were the way to decide what data to show on routes


