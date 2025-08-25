import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  image: {
    type: String, 
    required: false,
  },
  title: {
    type: String,
    required: false,
  },
  description: {
    type: String,
    required: true,
  }
});

 const Products = mongoose.model('Products', productSchema);
 export default Products;