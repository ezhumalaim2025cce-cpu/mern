import express from 'express'
import userRoutes from './Routes/userRoutes.js'
import { connection } from './Database/connection.js'
import {User} from './Model/UsersSchema.js'
import studentRoutes from './Routes/StudentsRoutes.js      '

const app = express()
import cors from 'cors'

app.use(cors())
app.use(express.json())

app.use('/users', userRoutes)
app.use('/students', studentRoutes)

app.get('/',async (req,res)=>{
    let users = await User.find()
    res.send(users)
})

const startServer = async () => {
    try {
        await connection()

        app.listen(5000, () => {
            console.log('server is running on port 5000')
        })
    }catch (error) {
    console.log('Server failed to start')
    console.log(error)
}
}

startServer()