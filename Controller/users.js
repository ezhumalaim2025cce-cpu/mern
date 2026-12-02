
import { User } from '../Model/UsersSchema.js'

export const users = async (req, res) => {
    let user = await User.find()
    res.send(user)
}

export const singleuser = async (req, res) => {
    let user = await User.findById(req.params.id)
    res.send(user)
}

export const create = async (req, res) => {
    let user = await User.create(req.body)
    res.send('New user Added')
}

export const update = async (req, res) => {
    let user = await User.findOneAndUpdate(
        { name: "Arun" },
        { $set: { age: 20 } }
    )
    res.send('User Updated')
}

export const deletebyid = async (req, res) => {
    let user = await User.findByIdAndDelete(req.params.id)
    res.send('User deleted')
}
