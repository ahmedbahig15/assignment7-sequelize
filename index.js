// Part1:Using Sequelize Define the following models

// const { Model, DataTypes } = require('sequelize');

// module.exports = (sequelize) => {
//   // ====================
//   // 1. User Model
//   // ====================
//   class User extends Model {}
  
//   User.init({
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//       allowNull: false
//     },
//     name: {
//       type: DataTypes.STRING, 
//       allowNull: false
//     },
//     email: {
//       type: DataTypes.STRING,
//       allowNull: false,
//       unique: true,
//       validate: {
//         isEmail: {
//           msg: 'Invalid email format'
//         },
//         notEmpty: {
//           msg: 'Email is required'
//         }
//       }
//     },
//     password: {
//       type: DataTypes.STRING,
//       allowNull: false,
//       validate: {
//         checkPasswordLength(value) {
//           if (value.length <= 6) {
//             throw new Error('Password must be longer than 6 characters');
//           }
//         }
//       }
//     },
//     role: {
//       type: DataTypes.ENUM('user', 'admin'),
//       allowNull: false,
//       defaultValue: 'user'
//     },
//     createdAt: {
//       type: DataTypes.DATE,
//       allowNull: false,
//       defaultValue: DataTypes.NOW
//     },
//     updatedAt: {
//       type: DataTypes.DATE,
//       allowNull: false,
//       defaultValue: DataTypes.NOW
//     }
//   }, {
//     sequelize,
//     modelName: 'User',
//     tableName: 'users',
//     timestamps: true
//   });

//   // ====================
//   // 2. Post Model (with paranoid soft-delete)
//   // ====================
//   class Post extends Model {}
  
//   Post.init({
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//       allowNull: false
//     },
//     title: {
//       type: DataTypes.STRING(200),
//       allowNull: false
//     },
//     content: {
//       type: DataTypes.TEXT,
//       allowNull: false
//     },
//     userId: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       field: 'user_id'
//     },
//     createdAt: DataTypes.DATE,
//     updatedAt: DataTypes.DATE,
//     deletedAt: DataTypes.DATE   
//   }, {
//     sequelize,
//     modelName: 'Post',
//     tableName: 'posts',
//     paranoid: true,               
//     timestamps: true
//   });

//   // ====================
//   // 3. Comment Model
//   // ====================
//   class Comment extends Model {}
  
//   Comment.init({
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//       allowNull: false
//     },
//     content: {
//       type: DataTypes.TEXT,
//       allowNull: false
//     },
//     postId: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       field: 'post_id'
//     },
//     userId: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       field: 'user_id'
//     },
//     createdAt: DataTypes.DATE,
//     updatedAt: DataTypes.DATE
//   }, {
//     sequelize,
//     modelName: 'Comment',
//     tableName: 'comments',
//     timestamps: true
//   });

//   // ====================
//   // Associations (important for foreign keys)
//   // ====================
//   User.hasMany(Post, { foreignKey: 'userId', onDelete: 'CASCADE' });
//   Post.belongsTo(User, { foreignKey: 'userId' });

//   Post.hasMany(Comment, { foreignKey: 'postId', onDelete: 'CASCADE' });
//   Comment.belongsTo(Post, { foreignKey: 'postId' });

//   User.hasMany(Comment, { foreignKey: 'userId' });
//   Comment.belongsTo(User, { foreignKey: 'userId' });

//   return { User, Post, Comment };
// };

// // Custom hook to validate name length > 2 characters before create
// User.beforeCreate((user, options) => {
//   if (user.name && user.name.trim().length <= 2) {
//     throw new Error('Name must be longer than 2 characters');
//   }
// });

// // Optional: also apply on update if name can be changed
// User.beforeUpdate((user, options) => {
//   if (user.changed('name') && user.name && user.name.trim().length <= 2) {
//     throw new Error('Name must be longer than 2 characters');
//   }
// });

//---------------------------------------------------------------------------------------------------------------

// Part 2: APIs (Ensure you apply the folder structure we discussed)
//A- User APIs
//1. Create a new user (using build and save) (make sure that the email does not exist before) (Don’t forget to Handle
//validation errors).


// 2. Create or update based on PK and use skip validation option.

// 3. Write an API endpoint to find a user by their email address.

// 4. Retrieve a user by their PK, excluding the “role” field from the response.


//B- Post APIs
//1. Create new Post (using new instance and save) (Get the post data from the body).

// 2. Delete a post by its id (Ensure that only the owner of the post can perform this action)

// 3. Retrieve all posts, including the details of the user who created each post and the associated comments. (Show
//only for the post the “id, title”, and for user “id, name”, and for the comments “id, content”)

// 4. Retrieve all posts and count the number of comments associated with each post.



// C- Comment APIs
// 1. Create a bulk of Comments.

//2. Update the content of a specific comment by its ID. (Ensure that only the owner of the comment can perform this
//action) (The user id that wants to perform this action will be given in the body).


//3. find a comment for a specific post, user, and content. If the comment exists, return it, otherwise, create a new
//comment with the given details.


// 4. Retrieve all comments that contain a specific word in their content and return the number of comments matched
//(use find and count).


// 5. Retrieve the 3 most recent comments for a specific post, ordered by creation date.


// 6. Get Specific Comment By PK with User and Post Information.