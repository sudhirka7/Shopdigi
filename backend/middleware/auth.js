import jwt from "jsonwebtoken";import User from "../models/User.js";
export async function protect(req,res,next){try{const h=req.headers.authorization||"";const token=h.startsWith("Bearer ")?h.slice(7):null;if(!token)return res.status(401).json({message:"Sign in required"});const d=jwt.verify(token,process.env.JWT_SECRET);req.user=await User.findById(d.id).select("-password");if(!req.user)return res.status(401).json({message:"User not found"});next();}catch{return res.status(401).json({message:"Invalid or expired token"});}}
export function adminOnly(req,res,next){if(req.user?.role!=="admin")return res.status(403).json({message:"Admin access required"});next();}
export async function optionalProtect(req,res,next){
  try{
    const h=req.headers.authorization||"";
    const token=h.startsWith("Bearer ")?h.slice(7):null;
    if(token){
      const d=jwt.verify(token,process.env.JWT_SECRET);
      req.user=await User.findById(d.id).select("-password");
    }
  }catch{}
  next();
}
