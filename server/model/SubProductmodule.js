import mongoose from 'mongoose';

const subproductSchema = new mongoose.Schema({
  heading: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  subHeading: {
    type: String,
    required: false,
  }
});

 const SubProducts = mongoose.model('SubProducts', subproductSchema);
 export default SubProducts;