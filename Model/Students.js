
import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    image: {
        type: String
    }
})

const student = mongoose.model('Student', studentSchema)

export default student
