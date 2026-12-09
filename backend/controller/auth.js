const bcrypt = require ('bcryptjs')
const User = require('../model/user')
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {
    try{
        const {name,email,password} = req.body;

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                message:'User already exist'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password : hashedPassword,
            role : 'USER'
        });

        res.status(201).json({
            message:'USER SUCCESSFULLY CREATED',
            user:{
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role

            }
        })

    }catch(error) {

        res.status(500).json({
            message: error.message
        });
    }
};

const loginuser = async (req,res) => {
    try{
        const {email,password} = req.body;

        if(!email || !password){
            return res.status(400).json({
                message: " Email and Password Required "
            })
        }

        

        const user = await User.findOne({email})
          

        if(!user){
            res.status(400).json({
                Message:" Invalid Email or Password"
            })
        }
     
        const isMatch = await bcrypt.compare(password,user.password)
        
        if(!isMatch){
            res.status(400).json({
                Message:"Invalid Email or Password"
            })
        }
        const token = jwt.sign({
            id:user._id,
            role:user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1d'
        }
    )
    res.status(200).json({
        Message:"LOGIC SUCCESSFUL",
        token: token,
        user:{
        
             id: user._id,
                name: user.name,
                email: user.email,
                role: user.role

        }
    })
    }
    catch(error){
        res.status(500).json({
            message:error.message
        })
    }
    
    
}
module.exports = { registerUser,loginuser } ;