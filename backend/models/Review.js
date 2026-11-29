import mongoose from "mongoose";
const schema=new mongoose.Schema({customer:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},rating:{type:Number,min:1,max:5,required:true},comment:{type:String,required:true,maxlength:1000},status:{type:String,enum:["pending","approved","rejected"],default:"pending"}},{timestamps:true});
export default mongoose.model("Review",schema);