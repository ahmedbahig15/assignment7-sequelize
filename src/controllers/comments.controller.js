//C1- const { Comment } = require("../models");

// exports.createBulkComments = async (req, res) => {
//   try {
//     const comments = req.body; // expecting array

//     if (!Array.isArray(comments)) {
//       return res.status(400).json({
//         message: "Input must be an array of comments"
//       });
//     }

//     await Comment.bulkCreate(comments);

//     return res.status(201).json({
//       message: "comments created."
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };


//2- const { Comment } = require("../models");

// exports.updateComment = async (req, res) => {
//   try {
//     const { commentId } = req.params;
//     const { userId, content } = req.body;

//     const comment = await Comment.findByPk(commentId);

//     if (!comment) {
//       return res.status(404).json({
//         message: "Comment not found."
//       });
//     }

//     // Check ownership
//     if (comment.userId !== userId) {
//       return res.status(403).json({
//         message: "You are not authorized to update this comment."
//       });
//     }

//     comment.content = content;
//     await comment.save();

//     return res.status(200).json({
//       message: "Comment updated."
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };


//3- exports.findOrCreateComment = async (req, res) => {
//   try {
//     const { postId, userId, content } = req.body;

//     const [comment, created] = await Comment.findOrCreate({
//       where: {
//         postId,
//         userId,
//         content
//       }
//     });

//     return res.status(200).json({
//       comment,
//       created
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };


//4- const { Op } = require("sequelize");
// const { Comment } = require("../models");

// // GET /comments/search?word=the
// const searchComments = async (req, res) => {
//   try {
//     const { word } = req.query;

//     if (!word) {
//       return res.status(400).json({ message: "Search word is required." });
//     }

//     const comments = await Comment.findAll({
//       where: {
//         content: {
//           [Op.like]: `%${word}%`
//         }
//       }
//     });

//     if (comments.length === 0) {
//       return res.status(404).json({ message: "No comments found." });
//     }

//     res.status(200).json({
//       count: comments.length,
//       comments
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };



//5- const getNewestComments = async (req, res) => {
//   try {
//     const { postId } = req.params;

//     const comments = await Comment.findAll({
//       where: { postId },
//       order: [["createdAt", "DESC"]],
//       limit: 3
//     });

//     if (comments.length === 0) {
//       return res.status(404).json({
//         message: "No comments found for this post."
//       });
//     }

//     res.status(200).json(comments);

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };



//6- const { Comment, User, Post } = require("../models");

// const getCommentDetails = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const comment = await Comment.findByPk(id, {
//       include: [
//         {
//           model: User,
//           as: "user",
//           attributes: ["id", "name", "email"]
//         },
//         {
//           model: Post,
//           as: "post",
//           attributes: ["id", "title", "content"]
//         }
//       ]
//     });

//     if (!comment) {
//       return res.status(404).json({
//         message: "no comment found"
//       });
//     }

//     return res.status(200).json(comment);

//   } catch (error) {
//     return res.status(500).json({
//       message: error.message
//     });
//   }
// };
