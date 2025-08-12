import postModel from "../models/postModel.js";

export const addPost = async (req, res) => {
    try {
        const { title,content } = req.body
        if(!title || !content){
            return res.status(500).json({messsage : 'required title,content'})
        }
        const newItem = await postModel.create({ title, content })
        res.status(201).json({ message: 'created new item', newItem });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Something went wrong' });
    }
}

export const getAllPosts = async (req, res) => {
    try {
        const posts = await postModel.find({})
        res.status(200).json(posts);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Something went wrong' });
    }

}


export const delPostById =  async(req,res)=>{
const {id} = req.params
try {
    await postModel.findByIdAndDelete(id)
    res.status(201).json({message : `deleted Post by id ${id}`})
} catch (error) {
    console.log(error.message);
}
}

export const editPostById = async ( req,res )=>{
    const {id} =  req.params
    try {
          const updatedPost = await postModel.findByIdAndUpdate(id,req.body,{new:true})
          res.json(updatedPost)
    } catch (error) {
        res.status(400).json({error:error.message})
        
    }
}