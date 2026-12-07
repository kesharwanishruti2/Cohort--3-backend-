import Product from "../models/ProductModel";

const createProduct = async (req,res)=>{
    try{
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

const { name, price, description, category } = req.body;
const product  = await Product.create({
    name,
    price,
    description,
    category,
    

})
    }
    catch(error){

    }

}