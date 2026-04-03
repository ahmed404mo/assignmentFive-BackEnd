import { Router } from "express";
import * as postService from "./post.service.js";

const router = Router();

// B- Post APIs (2 Grades):[cite: 4]
// 1. Create new Post (using new instance and save) (Get the post data from the body). (0.5 Grade)[cite: 4]
router.post("/", async (req, res) => {
  try {
    const result = await postService.createPost(req.body);
    return res.status(result.status).json({ message: result.message });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// 2. Delete a post by its id (Ensure that only the owner of the post can perform this action) (0.5 Grade)[cite: 4]
router.delete("/:postId", async (req, res) => {
  const { userId } = req.body;
  const result = await postService.deletePost(req.params.postId, userId);
  return res.status(result.status).json({ message: result.message });
});

// 3. Retrieve all posts, including the details of the user who created each post and the associated comments. (Show only for the post the "id, title", and for user "id, name", and for the comments "id, content") (0.5 Grade)[cite: 4]
router.get("/details", async (req, res) => {
  const result = await postService.getPostsDetails();
  return res.status(result.status).json(result.posts);
});

// 4. Retrieve all posts and count the number of comments associated with each post. (0.5 Grade)[cite: 4]
router.get("/comment-count", async (req, res) => {
  const result = await postService.getPostsCommentCount();
  return res.status(result.status).json(result.posts);
});

export default router;