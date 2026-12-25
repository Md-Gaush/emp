
import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

const monDb = process.env.MONN

export const DbConn = async () => {
    try {
        await mongoose.connect(monDb)
        console.log("DB Connected Successfully...")
    } catch (error) {
        console.log("DB Error:", error)
        throw error
    }
}
