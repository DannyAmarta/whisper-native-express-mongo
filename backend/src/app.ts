import express from "express"

import authRoutes from "./routes/authRoutes"
import chatRoutes from "./routes/chatRoutes"
import messageRoutes from "./routes/messageRoutes"
import userRoutes from "./routes/userRoutes"

const app = express()
const PORT = process.env.PORT || 3000

// app.listen(PORT, ()=>{
//     console.log("Server is up and running")
// })
app.use(express.json()) //parses incoming json request bodies and makes them avail as req body in your route handlers

app.get('/health', (req, res)=>{
    res.json({ status: 'ok', message: "server is running"})
})

app.use("/api/auth", authRoutes)
app.use("/api/chat", chatRoutes)
app.use("/api/messages", messageRoutes)
app.use("/api/users", userRoutes)
export default app