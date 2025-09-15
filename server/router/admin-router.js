const express = require("express");
const adminController = require("../controller/admin-controller");
const router = express.Router();
const authMiddleware = require("../middlewares/auth-middleware");
const adminMiddleware = require("../middlewares/admin-middleware");

// get all users
router
  .route("/users")
  .get(authMiddleware, adminMiddleware, adminController.getAllUsers);

// get all contacts
router
  .route("/contacts")
  .get(authMiddleware, adminMiddleware, adminController.getAllContacts);

// get single user route
router
  .route("/users/:id")
  .get(authMiddleware, adminMiddleware, adminController.getUserById);

// update user by id
router
  .route("/users/update/:id")
  .patch(authMiddleware, adminMiddleware, adminController.updateUserById);

// delete user
router
  .route("/users/delete/:id")
  .delete(authMiddleware, adminMiddleware, adminController.deleteUserById);
module.exports = router;

// delete user contact
router
  .route("/users/delete/contact/:id")
  .delete(authMiddleware, adminMiddleware, adminController.deleteContactById);
