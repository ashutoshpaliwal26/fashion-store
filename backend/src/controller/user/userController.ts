import { Request, Response } from "express";
import expressAsyncHandler from "express-async-handler";
import User from "../../models/User";

export const updateUserController = expressAsyncHandler(async(req : Request, res : Response) => {
    const { name, email , phone, dateOfBirth, bio, picture} = req.body;
    const user = req.user;

    console.log({user});

    const updateUser = await User.findByIdAndUpdate("", {
        name, email, phone, dateOfBirth, bio, picture
    })
    res.status(200).json({
        success : true,
        message : "Update Profile",
        user : updateUser
    })
})