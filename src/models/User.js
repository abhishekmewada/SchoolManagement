import mongoose from "mongoose";
// import { unique } from "next/dist/build/utils";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type:String, required:true, unique:true, lowercase:true, trim:true } ,
  password: String ,
  role:  { type: String, enum: ["user", "admin"], default: "user" },
});

export default mongoose.models.User || mongoose.model("User", userSchema);