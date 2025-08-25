import express from "express";
import multer from 'multer';
import { createaddBanner, deleteBanner, getBanners, getSingleBanner, updateBanner } from "../controller/bannerapi.js";
import { createProduct, deleteProduct, getProduct, getSingleProduct, updateProduct } from "../controller/productapi.js";
import {createsubProduct, updatesubProduct} from "../controller/SubProductapi.js"

const uploads = multer({dest: 'uploads/'});
const route = express.Router();

route.post('/createaddBanner', uploads.single('image'), createaddBanner);
route.get('/getBanners', getBanners )
route.delete('/deleteBanner/:id', deleteBanner);
route.put('/updateBanner/:id', uploads.fields([{ name: "image" }]), updateBanner);
route.get('/getSingleBanner/:id', getSingleBanner);

route.post('/createProduct', uploads.single('image'), createProduct);
route.get('/getProduct', getProduct );
route.delete('/deleteProduct/:id', deleteProduct);
route.put('/updateProduct/:id', uploads.fields([{ name: "image" }]), updateProduct);
route.get('/getSingleProduct/:id', getSingleProduct);

route.post('/createsubProduct', createsubProduct);
route.get('/updatesubProduct', updatesubProduct)

export default route;