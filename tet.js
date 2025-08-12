
import Post from '../models/post.js'

export const getAllPosts =  async (req, res) => {
    try {
        const posts = await Post.find()
        res.json(posts)
    } catch (error) {
        console.log(error);
    }
}

export const addPost = async (req,res)=>{
    const {title,content} = req.body

    try {
        const newPost = await Post.create({title,content})
        res.status(201).json({message: `created new Post ${newPost}`})
    } catch (error) {
        console.log(error.message);
    }
}

export const delPostById =  async(req,res)=>{
const {id} = req.params
try {
    await Post.findByIdAndDelete(id)
    res.status(201).json({message : `deleted Post by id ${id}`})
} catch (error) {
    console.log(error.message);
}
}

export const editPostById = async ( req,res )=>{
    const {id} =  req.params
    try {
          const updatedPost = await Post.findByIdAndUpdate(id,req.body,{new:true})
          res.json(updatedPost)
    } catch (error) {
        res.status(400).json({error:error.message})
        
    }
}