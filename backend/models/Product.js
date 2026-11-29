import mongoose from "mongoose";
const schema=new mongoose.Schema({name:{type:String,required:true},description:String,category:{type:String,required:true},price:{type:Number,required:true,min:0},image:String,stock:{type:Number,default:0},featured:{type:Boolean,default:false}},{timestamps:true});
export default mongoose.model("Product",schema);