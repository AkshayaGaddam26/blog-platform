const express = require("express");

const Comment = require("../models/Comment");
const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// ADD COMMENT
router.post("/:postId", authMiddleware, async (req, res) => {

  try {

    const { text } = req.body;

    // check post exists
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    const comment = new Comment({
      text,
      post: req.params.postId,
      user: req.user.id
    });

    await comment.save();

    res.status(201).json(comment);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


// GET COMMENTS FOR A POST
router.get("/:postId", async (req, res) => {

  try {

    const comments = await Comment.find({ post: req.params.postId })
      .populate("user", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


module.exports = router;