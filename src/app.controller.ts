import express from "express"
import { type Express } from "express"
import cors from "cors"
import { Server } from "socket.io"
const bootstrap = async ():Promise<void>=>{

    const app: Express = express()

    app.use(express.json())
    app.use(cors({
    origin: ["http://127.0.0.1:5500", "http://localhost:5500"]
}));


    const httpServer = app.listen(3001,()=>{
        console.log("Server is running on port 3001")
    })

    const io = new Server(httpServer)

    io.on("connection", (socket)=>{
        console.log("socket.Io is connected")
    })
}


export default bootstrap