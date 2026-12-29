const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const generateToken = (user)=>{
    return jwt.sign({
        id:user._id,
        role:user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn:process.env.JWT_EXPIRES_IN || '1d' 
    }
    );
};

// register
const register = async(req,res)=>{
    try{
        const {name,email,password} = req.body;

        //check required fileds

        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:'Please provide all required fields'
            });
        }

        //password length

        if(password.length < 6){
            return res.status(400).json({
                success:false,
                message:'Password must contain at least 6 characters'
            });
        }

        const existingUser = await User.findOne({
            email:email.toLowerCase().trim()
        });

        if(existingUser){
            return res.status(409).json({
                success:false,
                message:'Email already registered'
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            email: normalizedEmail,
            password:hashedPassword
        });

        // generate token

        const token = generateToken(user);

        res.status(200).json({
            success:true,
            message:'Registration successful',
            token,

            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:'Registration failed',
            error:error.message
        });
    }
};

const login = async(req,res)=>{
    try{
        const {email,password} = req.body;
        
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:'Email and password are required'
            });
        }

        const user = await User.findOne({
            email:email.toLowerCase().trim()
        });

        if(!user){
            return res.status(401).json({
                success:false,
                message:'Invalid email or password'
            });
        }

        const isMatch = await bcrypt.compare(
            password,user.password
        );

        if(!isMatch){
            return res.status(401).json({
                success:false,
                message:'Invalid email or password'
            });
        }

        const token = generateToken(user);

        res.status(200).json({
            success:true,
            message:'Login successful',

            token,

            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:'Login Failed!',
            error:error.message
        });
    }
};

module.exports = {register,login}