import Product from "../model/productmodule.js";

export const createProduct = async (req, res) => {
  try {

    const { title, description } = req.body;
    const image = req.file.filename;

    const newProduct = new Product({ title, description, image });
    await newProduct.save();

    res.status(201).json(newProduct);
  } catch (error) {
console.error('Error creating Product:', error);
    res.status(500).json({ message: 'Failed to create Product' });
  }
};

export const getProduct = async (req, res) => {
  try {
    const Productdata = await Product.find();
    res.status(200).json(Productdata);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Get single Product
export const getSingleProduct = async (req, res) => {
  try {
    const SingleProduct = await Product.findById(req.params.id);
    if (!Product) return res.status(404).json({ message: 'Product not found' });
    res.json(SingleProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: "Missing title or description" });
    }

    const updateData = {
      title,
      description,
    };

    if (req.files && req.files.image && req.files.image[0]) {
      updateData.image = req.files.image[0].filename;
    }

    const updated = await Product.findByIdAndUpdate(id, updateData, { new: true });

    res.status(200).json({ message: "Updated", data: updated });
  } catch (err) {
    console.error("Error in updateProduct:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};




export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
