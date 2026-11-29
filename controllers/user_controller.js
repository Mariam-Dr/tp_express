import User from "../models/user.js";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';
dotenv.config();

export async function registerUser(req, res) {
    const user=req.body;
    const salt = await bcrypt.genSalt();
    user.password = await bcrypt.hash(user.password, salt);
    await User.create(user);
    res.status(201).json({ message: "User bien enregistré" });
}
export async function login (req,resp){
    
    const {userName,password}=req.body;
    const user=User.findOne({userName:userName});
    if(!user){
        resp.status(401).json("nom d'utilisateur ou mot de passe incorrect!!!");

    }
    const res=bcrypt.compare(password,user.password);
    if(!res){
        resp.status(401).json("nom d'utilisateur ou mot de passe incorrect!!!");
    }
    const token=jwt.sign({"username":userName,"role":user.role},process.env.SECRET,{algorithm:'HS256',expiresIn:'1h'});
    resp.json(token);
}