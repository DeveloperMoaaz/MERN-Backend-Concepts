const express = require('express');
const path = require('path');
const app = express();
const user = require('./models/user');
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "public")));

app.get('/', (req, res)=>{
    res.render("index");
});
app.get('/create', (req, res)=>{
    res.render("create");
});

app.get('/read', async (req, res)=>{
    let allUsers = await user.find()
    res.render("read", {allUsers});
});

app.get('/delete/:id', async (req, res)=>{
    let allUsers = await user.findOneAndDelete({_id: req.params.id})
    res.redirect("/read");
});

app.post('/create', async (req, res)=>{
    let {name, email, age, phone} = req.body

   let createdUser = await user.create({
        name,
        email,
        age,
        phone,
    })
    // res.send(createdUser)
    res.redirect('/read')

})

app.get('/edit/:userid', async (req, res)=>{
    let userData = await user.findOne({_id: req.params.userid})
    res.render("edit", {user: userData})
});

app.post('/update/:userid', async (req, res)=>{
    let {name, email, age, phone} = req.body
    let userData = await user.findOneAndUpdate({_id: req.params.userid}, {name, email, age, phone}, {new: true})
    res.redirect('/read')
});

app.listen(3000, ()=>{
console.log('Server Started');
})