import mongoose from "mongoose"
import { DB_URI } from "../config/config.service.js"

const connectionDB = async()=>{

    await mongoose.connect(DB_URI)
    .then(()=>{
        console.log("DB connected successfully");
    })
    .catch((err:any)=>{
        console.log("DB fail to connect");   
    })
}

export default connectionDB