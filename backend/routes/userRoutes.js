const express = require("express")
const router = express.Router();
const { updateUser, deleteUser, userslist } = require("../controllers/userController");

router.get("/list", userslist);
router.put("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);


module.exports = router; 