const bcrypt = require ('bcryptjs')
const User = require('../model/user')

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

module.exports = { registerUser} ;