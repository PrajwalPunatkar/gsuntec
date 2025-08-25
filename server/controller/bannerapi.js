import Banner from "../model/addbanner.js";

export const createaddBanner = async (req, res) => {
  try {

    const { title, description } = req.body;
    const image = req.file.filename;

    const newBanner = new Banner({ title, description, image });
    await newBanner.save();

    res.status(201).json(newBanner);
  } catch (error) {
console.error('Error creating banner:', error);
    res.status(500).json({ message: 'Failed to create banner' });
  }
};

export const getBanners = async (req, res) => {
  try {
    const banner = await Banner.find().sort({ createdAt: -1 });
    res.status(200).json(banner);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Get single banner
export const getSingleBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) return res.status(404).json({ message: 'Banner not found' });
    res.json(banner);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update banner
// PUT /api/updateBanner/:id
export const updateBanner = async (req, res) => {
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

    const updated = await Banner.findByIdAndUpdate(id, updateData, { new: true });

    res.status(200).json({ message: "Updated", data: updated });
  } catch (err) {
    console.error("Error in updateBanner:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};



// Delete banner
export const deleteBanner = async (req, res) => {
  try {
    await Banner.findByIdAndDelete(req.params.id);
    res.json({ message: 'Banner deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
