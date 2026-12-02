
import express from 'express'
import { createStudent, getStudents } from '../Controller/Students.js'

const route = express.Router()

route.get('/students/:id', getStudents)
route.post('/student',upload.single('image'),createStudent)

export default route
