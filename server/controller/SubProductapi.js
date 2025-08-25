import SubProducts from "../model/SubProductmodule.js";

export const createsubProduct = async (req, res) => {
  try {

    const { title, description, heading, subHeading } = req.body;

    const newsubProduct = new SubProducts({ title, description, heading, subHeading });
    await newsubProduct.save();

    res.status(201).json(newsubProduct);
  } catch (error) {
console.error('Error creating Product:', error);
    res.status(500).json({ message: 'Failed to create Product' });
  }
};

export const getsubProduct = async (req, res) => {
  try {
    const subProductdata = await Product.find();
    res.status(200).json(subProductdata);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



export const getSinglesubProduct = async (req, res) => {
  try {
    const SinglesubProduct = await Product.findById(req.params.id);
    if (!Product) return res.status(404).json({ message: 'Product not found' });
    res.json(SinglesubProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const updatesubProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, heading, subHeading } = req.body;

    if (!title || !description || !heading || !subHeading) {
      return res.status(400).json({ error: "Missing title or description" });
    }

    const updateData = {
      title,
      description,
      heading,
      subHeading
    };

    const subupdated = await Product.findByIdAndUpdate(id, updateData, { new: true });

    res.status(200).json({ message: "Updated", data: subupdated });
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
