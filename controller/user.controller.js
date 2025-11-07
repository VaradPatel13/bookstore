import User from "../model/user.model.js"
import jwt from "jsonwebtoken";

const generateToken = (userId , role) => {
    return jwt.sign({userId , role},process.env.JWT_SECRET_KEY, {
        expiresIn : "30d"
    })
}

export const signup = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required!!"
            })
        }
        const userExist = await User.findOne({ email })

        if (userExist) {
            return res.status(409).json({
                message: "User already exists!!"
            })
        }

        const newUser = await User.create({
            username, email, password, role
        })

        const token = generateToken(newUser._id, newUser.role)

        res.status(201).json({
            success: true,
            message: "User created",
            token,
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role,
            }
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}