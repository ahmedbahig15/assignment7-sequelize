//1- const { User } = require("../models");

// exports.signup = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;

//     //  Check if email already exists
//     const existingUser = await User.findOne({ where: { email } });
//     if (existingUser) {
//       return res.status(400).json({
//         message: "Email already exists"
//       });
//     }

//     //  Create user using build & save
//     const user = User.build({
//       name,
//       email,
//       password,
//       role
//     });

//     await user.save();

//     return res.status(201).json({
//       message: "User added successfully"
//     });

//   } catch (error) {
//     // 3️⃣ Handle validation errors
//     if (error.name === "SequelizeValidationError") {
//       return res.status(400).json({
//         message: error.errors[0].message
//       });
//     }

//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };



//2- const { User } = require("../models");

// exports.createOrUpdate = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // find user by primary key
//     const user = await User.findByPk(id);

//     if (user) {
//       // UPDATE (skip validation)
//       await user.update(req.body, { validate: false });
//     } else {
//       // CREATE (with given PK) and skip validation
//       await User.create(
//         { id, ...req.body },
//         { validate: false }
//       );
//     }

//     return res.status(200).json({
//       message: "User created or updated successfully"
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };




//3- const { User } = require("../models");

// exports.getUserByEmail = async (req, res) => {
//   try {
//     const { email } = req.query;

//     if (!email) {
//       return res.status(400).json({
//         message: "Email is required"
//       });
//     }

//     const user = await User.findOne({
//       where: { email }
//     });

//     if (!user) {
//       return res.status(404).json({
//         message: "no user found"
//       });
//     }

//     return res.status(200).json(user);

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };



//4- const { User } = require("../models");

// exports.getUserById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const user = await User.findByPk(id, {
//       attributes: { exclude: ["role"] }   // exclude role field
//     });

//     if (!user) {
//       return res.status(404).json({
//         message: "no user found"
//       });
//     }

//     return res.status(200).json(user);

//   } catch (error) {
//     return res.status(500).json({
//       message: "Something went wrong",
//       error: error.message
//     });
//   }
// };
