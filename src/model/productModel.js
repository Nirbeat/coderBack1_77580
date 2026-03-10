import { Schema, model } from "mongoose";

const productSchema = new Schema({
    title: String,
    description: String,
    price: Number,
    category: String,
    stock: Number,
    status: Boolean,
    code: {
        type: String,
        unique: true,
        required: true
    },
    thumbnails: Array
});

export const productModel = model("product", productSchema);