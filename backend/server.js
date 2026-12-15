const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/Authroutes');
const {
    protect,
    authorizeRoles
} = require('./middleware/authmiddleware');
const studentRoutes = require('./routes/studentsroutes');




const app = express();


dotenv.config({ path: require('path').join(__dirname, '.env') });



const port = process.env.PORT || 5000

app.use(express.json())
app.use('/api/auth', authRoutes);



app.get('/api/status',(req,res) =>{
    res.json({message:'The api stauts working'})
})

app.get('/api/protected', protect, (req, res) => {
    res.json({
        message: 'You accessed a protected API!',
        user: req.user
    });
});

app.use('/api/students', studentRoutes);

app.get('/',(req,res) =>{
    res.send('WELCOME TO SERVER')
})


const Startserver = async () =>{
    await connectDB();

    app.listen(port,() =>{
    console.log(`THE SERVER RUNS ON THE PORT ${port}`)
})
}


app.get(
    '/api/admin',
    protect,
    authorizeRoles('ADMIN'),
    (req, res) => {
        res.status(200).json({
            message: 'Welcome Admin! Access granted.'
        });
    }
);



app.get(
    '/api/user',
    protect,
    authorizeRoles('USER'),
    (req, res) => {
        res.status(200).json({
            message: 'Welcome User! Access granted.'
        });
    }
);



Startserver();

