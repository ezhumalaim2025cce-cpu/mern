
    import mongoose from 'mongoose'

    export const connection = async () => {
        try {
            await mongoose.connect('mongodb+srv://fullstack:y3BuCDEns9yKvSxC@cluster0.xoo2c6k.mongodb.net/')

            console.log('Database connected successfully')
        }
        catch (error) {
            console.log('Database connectivity failed')
            console.log(error.message)
            throw error
        }
    }
