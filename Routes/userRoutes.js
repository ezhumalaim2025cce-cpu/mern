
import express from 'express'
import { create, users, singleuser, update, deletebyid } from '../Controller/users.js'

let route = express.Router()

route.get('/', users)
route.get('/:id', singleuser)
route.post('/', create)
route.put('/', update)
route.delete('/:id', deletebyid)
route.post('/user',Upload.single('image'),)

export default route
