import userModel from "../model/user.model.js"
export const register = async(req,res)=>{


    /**
 * req.body = {email,phone,password}
 * 
 *  * req.body = {
 * email:"jhsdfghjds",
 * phone:"kjsdfnkjds",
 * password:"         "
 * }
 * 
 */
const {email,password,phone} = req.body
// errors =[]

//     if(!email){
//  errors.push({
//   field:"email",
//   message:"Email is Required"  
//  })
//     }
// const emailRegex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// if(email && !emailRegex.test(email)){
//     errors.push({
//         field:"email",
//         message:"Invalid Email Address"
//     })
// }
// if(!phone){
//     errors.push({
//         field:"phone",
//         message:"Phone number is required"
//     })
// }
// const phoneRegex = /^(\+91[\-\s]?)?[0]?(91)?[6-9]\d{9}$/
// if(phone &&!phoneRegex.test(phone)){
//     errors.push({
//         fields:"phone",
//         message:"Invalid phone number"
//     })
// }
// // password aya bhi raha hai nahi 
// if(!password &&!(password.trim())){
//     errors.push({
//         field:"password",
//         message:"Password is required"
//     })
// }
// if((password.trim()).length<6){
//     errors.push({
//         field:"password",
//         message:"password must contain minimum 6 characters"
//     })
// }

// if(errors.length>0){
//     return res.status(400).json({
//         message:"Invalid Request ",
//         errors
//     })
// }

const user = await userModel.create({
    email,
    phone,
    password:password

})
res.status(201).json({
    message:"user registered successfully",
    data:{
        email,
        phone,
        id:user._id
    }
})
}