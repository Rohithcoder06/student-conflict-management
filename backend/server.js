const express = require('express');
const dotenv = require('dotenv');
const { connect } = require('mongoose');
const connectDB = require('./config/db');
const authRoutes = require('./routes/Authroutes');



const app = express();


dotenv.config();



const port = process.env.PORT || 5000

app.use(express.json())
app.use('/api/auth', authRoutes);



app.get('/api/status',(req,res) =>{
    res.json({message:'The api stauts working'})
})

app.get('/',(req,res) =>{
    res.send('WELCOME TO SERVER')
})


const Startserver = async () =>{
    await connectDB();

    app.listen(port,() =>{
    console.log(`THE SERVER RUNS ON THE PORT ${port}`)
})
}

Startserver();

