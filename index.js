const express = require('express');
const path = require('path');
const app = express();

const mongoose = require('mongoose');
const userModel = require('./src/models/user.model');
const contactModel = require('./src/models/contact.model'); 

//cau hinh de su dung json
app.use(express.json());

app.use(express.static(path.join(__dirname,'src', 'views')));

app.get('/', (req, res) => {
    const indexPath = path.join(__dirname, 'src', 'views', 'index.html');
    res.sendFile(path.join(indexPath));
});
app.get('/admin/users', (req, res) => {
    const indexPath = path.join(__dirname, 'src', 'views', 'adminUser.html');
    res.sendFile(path.join(indexPath));
});
app.get('/admin/contacts', (req, res) => {
    const indexPath = path.join(__dirname, 'src', 'views', 'adminContact.html');
    res.sendFile(path.join(indexPath));
});

const port = 8000;

const userRouter = require('./src/routes/user.router');
const contactRouter = require('./src/routes/contact.router');

app.use('/users', userRouter);
app.use('/contacts', contactRouter);
app.use(express.static("./src/views"));

mongoose.connect("mongodb://127.0.0.1:27017/CRUD_Shop24h")
    .then(() => {
        console.log("Connect mongoDB Successfully");
    })
    .catch((err) => {
        console.log(err);
    });

app.get('/test/mongo-connection', (req, res) => {
    res.json({ message: "MongoDB connected successfully" });
});

module.exports = app;

////////////

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
