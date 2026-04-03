import { CommentModel, UserModel, PostModel } from "../../DB/model/index.js";
import { Op } from "sequelize";

// 1. Create a bulk of Comments.[cite: 4]
export const createBulkComments = async (comments) => {
  await CommentModel.bulkCreate(comments);
  return { status: 201, message: "comments created." };
};

// 2. Update the content of a specific comment by its ID. (Ensure that only the owner of the comment can perform this action)[cite: 4]
export const updateComment = async (commentId, userId, content) => {
  const comment = await CommentModel.findByPk(commentId);
  if (!comment) return { status: 404, message: "comment not found." };

  if (comment.userId !== parseInt(userId)) {
    return {
      status: 403,
      message: "You are not authorized to update this comment.",
    };
  }

  comment.content = content;
  await comment.save();
  return { status: 200, message: "Comment updated." };
};

// 3. find a comment for a specific post, user, and content. If the comment exists, return it, otherwise, create a new comment with the given details.[cite: 4]
export const findOrCreateComment = async (data) => {
  const [comment, created] = await CommentModel.findOrCreate({
    where: {
      postId: data.postId,
      userId: data.userId,
      content: data.content,
    },
    defaults: data,
  });
  return { status: 200, comment, created };
};

// 4. Retrieve all comments that contain a specific word in their content and return the number of comments matched (use find and count).[cite: 4]
export const searchComments = async (word) => {
  const { count, rows } = await CommentModel.findAndCountAll({
    where: {
      content: { [Op.like]: `%${word}%` },
    },
  });
  if (count === 0) return { status: 404, message: "no comments found." };
  return { status: 200, count, comments: rows };
};

// 5. Retrieve the 3 most recent comments for a specific post, ordered by creation date.[cite: 4]
export const getRecentComments = async (postId) => {
  const comments = await CommentModel.findAll({
    where: { postId: postId }, // تأكد أن اسم العمود هنا postId وليس postID
    order: [["createdAt", "DESC"]],
    limit: 3,
  });
  return { status: 200, comments };
};

// 6. Get Specific Comment By PK with User and Post Information.[cite: 4]
export const getCommentDetails = async (id) => {
  const comment = await CommentModel.findByPk(id, {
    include: [
      { model: UserModel, attributes: ["id", "name", "email"] },
      { model: PostModel, attributes: ["id", "title", "content"] },
    ],
  });
  if (!comment) return { status: 404, message: "no comment found" };
  return { status: 200, comment };
};