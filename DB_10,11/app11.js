const express = require('express');
const app = express();
const userModel = require('./userModel');

app.get('/', (req, res)=>{
    res.send('Working on Port 3000')
})

////         CRUD OPERATIONS

app.get('/create', async (req, res)=>{
   let createdUser = await userModel.create({
    name: "Moaazzz",
    userName: "moaazzz26",
    email: "workmoaaz@gmail.com",
    })
    res.send(createdUser);
})

app.get('/read', async (req ,res)=>{
    let readedUser = await userModel.find({name:"Moaazzz"})
    res.send(readedUser)
})


app.get('/update', async (req, res)=>{
  let updatedUser = await userModel.findOneAndUpdate(
    {userName:"moaaz26"}, {name:"Syed Moaaz"}, {new:true})
    res.send(updatedUser);
})

app.get('/delete', async (req, res)=>{
    let deletedUser = await userModel.findOneAndDelete({name:"Moaaz"})
    const deletedUserMsg =  `${deletedUser.name} has been deleted!`;
    res.send(deletedUserMsg);

})


app.listen(3000, ()=>{
    console.log("Server Working")
});