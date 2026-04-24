import express from "express";
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";

const app = express();// create an instance of express application
app.use(express.json())

//declare routes
app.use('/api/v1/users', userRouter) // http://localhost:4000/api/v1/users/register
app.use('/api/v1/posts', postRouter) // http://localhost:4000/api/v1/posts/create

export default app;