
import student from '../Model/Students.js'

export const getStudents = async (req, res) => {
    try {
        const id = req.params.id

        const student = await Student.findById(id)

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            })
        }

        res.status(200).json(student)

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// CREATE Student
export const createStudent = async (req, res) => {
    try {
        const { name, age, department } = req.body

        const student = new Student({
            name,
            age,
            department,
            image: req.file ? req.file.filename : null
        })

        await student.save()

        res.status(201).json({
            message: 'Student created successfully',
            student
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
