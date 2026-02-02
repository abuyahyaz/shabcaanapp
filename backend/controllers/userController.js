const User = require("../models/users");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt"); 


const login = async (req, res) => {
    try{
        const { email, password } =  req.body;

        if(!email || !password)
        {
            return res.status(200).json({issuccess:false, message:"Email and Password is required"});            
        }

        const found = await User.findOne({ email });
        if(!found){
            return res.status(200).json({issuccess:false, message:"User not found"});            
        }

        const isMatched = await bcrypt.compare(password,found.password);
        if(!isMatched){
            return res.status(200).json({issuccess:false, message:"Invalid credentials"});            
        }

        //give token using jwt
        const jobj = {email:found.email, userName:found.name } ;
        const token = jwt.sign(jobj, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

        return res.json({
            issuccess: true,
            message:"credentials are valid. good",
            data:token
        });

    }catch(err){
        return res.status(200).json({
            issuccess: false,
            message:err.message,
            data:null
        });
    }
}

const register = async (req, res) => {
    try{
        const { name, email, password } = req.body;

        const passHash =await bcrypt.hash(password,10);
        console.log(passHash);
        const newuser = new User({
            name, email, password:passHash
        });
        const result = await newuser.save();
        return res.json({
            issuccess: true,
            message:"user registered",
            data:result
        });


    }catch(err){
        return res.status(200).json({
            issuccess: false,
            message:err.message,
            data:null
        });
    }
    
}

const userslist = async (req, res) => {
    try{
        const allusers = await User.find();
        return res.json({
            issuccess: true,
            message:"users fetched",
            data:allusers
        });

    }catch(err){
        return res.status(501).json({
            issuccess: false,
            message:err.message,
            data:null
        });
    }


    
}

const updateUser = async (req, res) => {
    try{
        const { id } = req.params;
        const { name, email, password } = req.body;
        if(!name || !email || !password){
            throw new Error('Name, email and password are required');
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await User.findByIdAndUpdate(id, { name, email, password: hashedPassword }, { new: true });
        return res.json({
            issuccess: true,
            message:"user updated",
            data:result
        });
    }catch(error){
        return res.status(200).json({
            issuccess: false,
            message:err.message,
            data:null
        });
    }

    
}

const deleteUser = async (req, res) => {
    try{
        const { id } = req.params;
        const found= await User.findById(id);
        if(!found){
            throw new Error('User not found');
        }

        const result = await User.findByIdAndDelete(id);
        return res.json({
            issuccess: true,
            message:"user deleted",
            data:result
        });
    }catch(error){
        return res.status(200).json({
            issuccess: false,
            message:err.message,
            data:null
        });
    }
    
}

module.exports = { login, register, userslist, updateUser, deleteUser };