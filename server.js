import express from 'express'
import dotenv from 'dotenv'
import postRouter from './routes/postRoute.js'
import { handleError } from './middlewares/HandleError.js'
import connectDb from './db.js'

dotenv.config()
const app = express()
const port = process.env.PORT
connectDb()


 app.listen(port, () => {
      console.log(`Server is running on port ${port}`)
 })

app.use(express.json())


app.use('/posts',postRouter)
app.use(handleError)
