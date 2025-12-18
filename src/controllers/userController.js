import userSchema from "../models/userSchema.js"
import bcrypt from "bcrypt"
import Jwt from "jsonwebtoken"
import dotenv from "dotenv/config"


export const register = async (req, res) => {
    try {
        const { userName, email, password } = req.body
        const existing = await userSchema.findOne({ email })
        if (existing) {
            return res.status(400).json({
                success: false,
                messege: "user already exist"

            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await userSchema.create({ userName, email, password: hashedPassword })

        const token = Jwt.sign({ id: user._id }, process.env.secretKey, {
            expiresIn: "5m"
        })

        user.token = token
        await user.save()

        if (user) {
            return res.status(201).json({
                success: true,
                messege: "user register succesful",
                user

            })
        }


    } catch (error) {
        return res.status(500).json({
            success: false,
            messege: error.messege
        })
    }
}

export const login = async (req, res) => {
    try {


        const { email, password } = req.body
        const user = await userSchema.findOne({ email: email })
        if (!user) {
            return res.status(500).json({
                success: false,
                messege: "unauthorize user"
            })
        }

        const passwordCheck = await bcrypt.compare(password, user.password)
        if (!passwordCheck) {
            return res.status(500).json({
                success: false,
                messege: "incorect password"
            })
        }
        else if (passwordCheck && user.isVerified === true) {
            const accessToken = Jwt.sign(
                {
                    id: user._id
                },
                process.env.secretKey,
                {
                    expiresIn: "10days"
                }
            )

            const refreshToken = Jwt.sign(
                {
                    id: user._id
                },
                process.env.secretKey,
                {
                    expiresIn: "30days"
                }
            )

            user.isLoggedIn = true;
            await user.save()
            return res.status(400).json({
                success: true,
                messege: "loggedin succesfully",
                accessToken: accessToken,
                refreshToken: refreshToken,
                data: user,
            })
        }

        else {
            return res.status(500).json({
                success: false,
                messege: "verification 1st",
            })
        }
    }

    catch (error) {
        return res.status(500).json({
            success: false,
            messege: error.messege,
        })
    }
}





