import app from "./src/app.ts"
import { connectDB } from "./src/config/database.ts"
import dotenv from "dotenv"
dotenv.config({ quiet: true })

const PORT = process.env.PORT || 3000

connectDB().then(()=>{
    app.listen(PORT, ()=>{
        console.log("Server is running on PORT:", PORT)
    })
})