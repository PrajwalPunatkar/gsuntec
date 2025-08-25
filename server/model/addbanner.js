import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema({
  image: {
    type: String, // File name or URL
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

 const Banner = mongoose.model('addbanners', bannerSchema);
 export default Banner;