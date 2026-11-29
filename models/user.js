import mongoose from "mongoose";


const userSchema = new mongoose.Schema({

  userName: { 
    type: String,
     required: true,
    unique:true},
  password: { type: String,
     required: true, 
     unique: true },

  role: { type: String,
     enum: ["admin", "user"],
      default: "user"},
});

const user=mongoose.model("User",userSchema);
export default user;