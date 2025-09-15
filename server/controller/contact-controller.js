const Contact = require("../models/contact-model");

const contactForm = async (req, res) => {
  try {
    const { username, email, message } = req.body;
    await Contact.create({ username, email, message });
    return res.status(200).json({ username, email, message });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "message not delivered" });
  }
};

module.exports = contactForm;
