import mongoose from "mongoose";

const invScheema = mongoose.Schema({
   title :String,
   content : String
})

const invModal = mongoose.model('posts', invScheema)

export default invModal