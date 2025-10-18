const { imageUploadUtil } = require("../../helpers/cloudinary");
const Product = require("../../models/Product");

const handleImageUpload = async (req, res) => {
    try {
        const b64 = Buffer.from(req.file.buffer).toString('base64');
        const url = "data:" + req.file.mimetype + ";base64," + b64;
        const result = await imageUploadUtil(url);

        res.json({
            success: true,
            result
        })
    } catch (error) {
        console.log("FAILED TO UPLOAD IMAGE", error);
        res.json({
            success: false,
            message: "Error Occurred"
        })
    }
}

// add new product
const addProduct = async (req, res) => {
    try {
        const { image, title, description, brand, category, price, salePrice, totalStock } = req.body;

        const newProduct = new Product({ image, title, description, brand, category, price, salePrice, totalStock });

        await newProduct.save();

        res.status(201).json({
            success: true,
            data: newProduct
        })
    } catch (error) {
        console.log("ADD PRODUCT FAILED", error)
        res.status(500).json({
            success: false,
            message: 'Error Occurred'
        })
    }
}
// fetch all products
const getAllProducts = async (req, res) => {
    try {
        const listOfProducts = await Product.find({});
        res.status(200).json({
            success: true,
            data: listOfProducts
        })
    } catch (error) {
        console.log("getAllProducts FAILED", error)
        res.status(500).json({
            success: false,
            message: 'Error Occurred'
        })
    }
}

// edit a product
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const theProduct = await Product.findById(id);

        if (!theProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        const { image, title, description, brand, category, price, salePrice, totalStock } = req.body;

        theProduct.image = image || theProduct.image;
        theProduct.title = title || theProduct.title;
        theProduct.description = description || theProduct.description;
        theProduct.brand = brand || theProduct.brand;
        theProduct.category = category || theProduct.category;
        theProduct.price = !price ? 0 : price || theProduct.price;
        theProduct.salePrice = !salePrice ? 0 : salePrice || theProduct.salePrice;
        theProduct.totalStock = totalStock || theProduct.totalStock;

        await theProduct.save();

        res.status(200).json({
            success: true,
            data: theProduct
        })
    } catch (error) {
        console.log("updateProduct FAILED", error)
        res.status(500).json({
            success: false,
            message: 'Error Occurred'
        })
    }
}

// delete a product
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const theProduct = await Product.findByIdAndDelete(id);

        if (!theProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully!"
        })
    } catch (error) {
        console.log("deleteProduct FAILED", error)
        res.status(500).json({
            success: false,
            message: 'Error Occurred'
        })
    }
}

module.exports = { handleImageUpload, addProduct, getAllProducts, updateProduct, deleteProduct }