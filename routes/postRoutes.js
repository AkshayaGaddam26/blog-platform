const express = require("express");

const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE POST
router.post("/", authMiddleware, async (req, res) => {

  try {

    const { title, content } = req.body;

    const newPost = new Post({
      title,
      content,
      author: req.user.id
    });

    await newPost.save();

    res.status(201).json(newPost);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});



// GET ALL POSTS
router.get("/", async (req, res) => {

  try {

    const posts = await Post.find()
      .populate("author", "username email");

    res.status(200).json(posts);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});



// UPDATE POST
router.put("/:id", authMiddleware, async (req, res) => {

  try {

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedPost);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});




// DELETE POST
router.delete("/:id", authMiddleware, async (req, res) => {

  try {

    await Post.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Post deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


module.exports = router;