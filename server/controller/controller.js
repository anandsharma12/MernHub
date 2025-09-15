const User = require("../models/user-model");
const bcrypt = require("bcryptjs");

const home = (req, res) => {
  try {
    res.status(200).send("welcome to home page");
  } catch (error) {
    console.log(error);
    res.status(400).send({ msg: "Page not found!" });
  }
};

const register = async (req, res, next) => {
  try {
    const { username, email, phone, password } = req.body;
    const userExist = await User.findOne({ email: email });

    if (userExist) {
      return res.status(400).send({ message: "email already exist" });
    }

    const userCreated = await User.create({ username, email, phone, password });
    res.status(201).json({
      userCreated,
      token: await userCreated.generateToken(),
      userId: userCreated._id.toString(),
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExist = await User.findOne({ email });

    if (!userExist) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const isMatch = await userExist.comparePassword(password);
    if (isMatch) {
      res.status(200).json({
        msg: "login successful",
        token: await userExist.generateToken(),
        userId: userExist._id.toString(),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json("internal server error");
  }
};

const user = async (req, res) => {
  try {
    const userData = req.user;
    console.log(userData);
    return res.status(200).json({ userData });
  } catch (error) {
    console.log("error from user route:", error);
  }
};

module.exports = { home, register, login, user };
