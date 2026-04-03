import { Router } from "express";
import * as commentService from "./comment.service.js";

const router = Router();

// C- Comment APIs (3 Grades):[cite: 4]
// 1. Create a bulk of Comments. (0.5 Grade)[cite: 4]
router.post("/", async (req, res) => {
  const result = await commentService.createBulkComments(req.body.comments);
  return res.status(result.status).json({ message: result.message });
});

// 2. Update the content of a specific comment by its ID. (Ensure that only the owner of the comment can perform this action) (The user id that wants to perform this action will be given in the body). (0.5 Grade)[cite: 4]
router.patch("/:commentId", async (req, res) => {
  const { userId, content } = req.body;
  const result = await commentService.updateComment(
    req.params.commentId,
    userId,
    content,
  );
  return res.status(result.status).json({ message: result.message });
});

// 3. find a comment for a specific post, user, and content. If the comment exists, return it, otherwise, create a new comment with the given details. (0.5 Grade)[cite: 4]
router.post("/find-or-create", async (req, res) => {
  const result = await commentService.findOrCreateComment(req.body);
  return res
    .status(result.status)
    .json({ comment: result.comment, created: result.created });
});

// 4. Retrieve all comments that contain a specific word in their content and return the number of comments matched (use find and count). (0.5 Grade)[cite: 4]
router.get("/search", async (req, res) => {
  const result = await commentService.searchComments(req.query.word);
  if (result.status === 404)
    return res.status(404).json({ message: result.message });
  return res
    .status(200)
    .json({ count: result.count, comments: result.comments });
});

// 5. Retrieve the 3 most recent comments for a specific post, ordered by creation date. (0.5 Grade)[cite: 4]
router.get("/newest/:postId", async (req, res) => {
  const result = await commentService.getRecentComments(req.params.postId);
  return res.status(200).json(result.comments);
});

// 6. Get Specific Comment By PK with User and Post Information. (0.5 Grade)[cite: 4]
router.get("/details/:id", async (req, res) => {
  const result = await commentService.getCommentDetails(req.params.id);
  if (result.status === 404)
    return res.status(404).json({ message: result.message });
  return res.status(200).json(result.comment);
});

export default router;