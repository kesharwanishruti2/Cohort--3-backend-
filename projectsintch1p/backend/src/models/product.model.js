import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    title:{
        type:String,
        maxLength:50,
        minLength:2,
        required:true
    },
    description:{
            type:String,
            required:true,
            minLength:2,
            maxLength:500
  },
    images:{
      type:  [{
            type:String  
        }],
        validate:{
            validator:images=>images.length<=5,
            message:"A Product can have atmost 5 image"

        }
    },
        price:{
            amount:{
                type:Number,
                requried:true
        },
            currency:{
                type:String,
                enum:["INR","USD"],
                default:"INR"
            }
        },
 sizes:[
    {
        size:{
            type:String,
            enum:["XS", "S","M","L","XL","XXL"],
            required:true
        },
        stock:{
            type:Number,
            min:0,
            default:0
        }

    }
 ],
 seller:{
    type:mongoose.Types.ObjectId,//ye db jo id hoti hai vaha se aye ga 
    ref:"user",//ye aya ga users collection mai se 
    required:true
 }

})

const productModel = mongoose.model("products",productSchema)
export default productModel