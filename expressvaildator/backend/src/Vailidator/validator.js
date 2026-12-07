import {body,validationResult} from "express-validator"
export const registerValidation = [
        body("email")
            .exists().withMessage("Email is Required")
            .isEmail().withMessage("Invalid Email Address"),
        body("phone")
            .exists().withMessage("Phone Number is Required")
            .trim()
            .isMobilePhone("en-IN").withMessage("Invalid Phone Number"),
        body("password")
            .exists().withMessage("password is Required")
            .trim().isLength({min:6}).withMessage("password at least 6 characters long"),
            (req,res,next)=>{
                if(!error.isEmpty()){
                    return res.status(400).json({
                        message:"Invalid Request",
                        errors:errors.array()
                    })
                }
                next()
            }
        ]