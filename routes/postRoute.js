import express from 'express'
import { getAllPosts,addPost,editPostById,delPostById } from '../controllers/postController.js'

const postRouter = express.Router()

postRouter.post('/addpost', addPost)
postRouter.get('/getposts', getAllPosts)
postRouter.patch('/editpost/:id', editPostById)
postRouter.delete('/delpost/:id', delPostById )

export default postRouter