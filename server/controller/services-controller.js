const Service = require("../models/services-model");
const services = async (req, res) => {
  try {
    const response = await Service.find();
    if (!response) {
      res.status(400).json({ msg: "No service found" });
    }
    res.status(200).json({ response });
  } catch (error) {
    console.log("services:", error);
  }
};

module.exports = services;
