//B1- const { Post } = require("../models");

// exports.createPost = async (req, res) => {
//   try {
//     const { title, content, userId } = req.body;

//     // create new instance
//     const post = new Post({
//       title,
//       content,
//       userId
//     });

//     await post.save();

//     return res.status(201).json({
//       message: "Post created successfully."
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };


//2- exports.deletePost = async (req, res) => {
//   try {
//     const { postId } = req.params;
//     const { userId } = req.body; // assume userId comes from logged-in user

//     const post = await Post.findByPk(postId);

//     if (!post) {
//       return res.status(404).json({
//         message: "Post not found."
//       });
//     }

//     // check ownership
//     if (post.userId !== userId) {
//       return res.status(403).json({
//         message: "You are not authorized to delete this post."
//       });
//     }

//     await post.destroy();

//     return res.status(200).json({
//       message: "Post deleted."
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };


//3- const { Post, User, Comment } = require("../models");

// exports.getPostsWithDetails = async (req, res) => {
//   try {
//     const posts = await Post.findAll({
//       attributes: ["id", "title"],

//       include: [
//         {
//           model: User,
//           attributes: ["id", "name"]
//         },
//         {
//           model: Comment,
//           attributes: ["id", "content"]
//         }
//       ]
//     });

//     return res.status(200).json(posts);

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };



//4- const { Sequelize } = require("sequelize");

// exports.getPostsWithCommentCount = async (req, res) => {
//   try {
//     const posts = await Post.findAll({
//       attributes: [
//         "id",
//         "title",
//         [Sequelize.fn("COUNT", Sequelize.col("Comments.id")), "commentCount"]
//       ],
//       include: [
//         {
//           model: Comment,
//           attributes: []
//         }
//       ],
//       group: ["Post.id"]
//     });

//     return res.status(200).json(posts);

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };
