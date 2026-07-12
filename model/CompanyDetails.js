import mongoose, { Schema } from "mongoose";


const companyDetailsSchema = new mongoose.Schema({
    companyName:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    
})

export default mongoose.model("CompanyDetailsModel", companyDetailsSchema);