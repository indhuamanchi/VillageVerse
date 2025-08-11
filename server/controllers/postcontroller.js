const Post=require("../models/post")
const User=require("../models/User")
exports.addPost = async (req, res) => {
  try {
    const { user, category, title, description, images } = req.body;

    if (!user || !category || !title) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newPost = new Post({
      user,
      category,
      title,
      description,
      images: images || []
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getposts = async(req,res)=>{
    try{
        const post=await Post.find()
        res.json(post)
    }catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
      }
};

