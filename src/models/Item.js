import { Schema, model } from 'mongoose';
const schema = new Schema({title:{type:String,required:true,maxlength:120},description:{type:String,required:true,maxlength:1000},fileUrl:{type:String,required:true},publicId:{type:String,required:true},extraData:{quote:String,author:String}},{timestamps:true,optimisticConcurrency:true});
export default model('Item',schema);
