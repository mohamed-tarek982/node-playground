const express = require("express");
const router = express.Router();

const { body } = require("express-validator");

const authController = require("../controllers/auth");
const { User } = require("../models");

const validateEmail = body("email")
  .trim()
  .isEmail()
  .withMessage("Please enter a valid email.")
  // dummy custom validator: reject a specific address
  .custom((value) => {
    if (value.toLowerCase() === "test@test.com") {
      throw new Error("This email address is forbidden.");
    }
    return true;
  })
  .normalizeEmail();

// signup only: runs after validateEmail, so the value is already normalized

const validateSignupPassword = [
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long."),
  body("confirmPassword").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("Passwords do not match.");
    }
    return true;
  }),
];

const validateEmailNotTaken = body("email").custom(async (value) => {
  if (await User.exists({ email: value })) {
    throw new Error("An account with this email already exists.");
  }
  return true;
});

router.get("/signup", authController.getSignup);
router.post(
  "/signup",
  validateEmail,
  validateEmailNotTaken,
  validateSignupPassword,
  authController.postSignup,
);

router.get("/login", authController.getLogin);
router.post("/login", validateEmail, authController.postLogin);

router.post("/logout", authController.postLogout);

module.exports = router;
