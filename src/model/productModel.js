import { Schema, model } from "mongoose";
// IMPORTAMOS PAGINATE PARA NO TENER QUE HACER UN PAGINADO A MANO
import mongoosePaginate from "mongoose-paginate-v2";
// PARA INDEXAR, LA PREGUNTA QUE HAY QUE HACERSE ES 
// "POR QUÉ PROPIEDADES ES MÁS PROBABLE QUE ALGUIEN QUIERA FILTRAR?"

const productSchema = new Schema({
    title: String,
    description: String,
    price: Number,
    category: {
        type: String,
        index: true
    },
    stock: Number,
    status: Boolean,
    code: {
        type: String,
        unique: true,
        required: true
    },
    thumbnails: Array
});

productSchema.plugin(mongoosePaginate);

export const productModel = model("product", productSchema);