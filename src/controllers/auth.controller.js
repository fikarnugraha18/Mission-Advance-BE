const authService = require("../services/auth.service");

exports.register = async (req, res) => {
  try {
    await authService.registerUser(req.body);
    res.status(201).json({ message: "Register success, check email" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const token = await authService.loginUser(
      req.body.email,
      req.body.password
    );
    res.json({ message: "Login success", token });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    await authService.verifyEmail(req.params.token);
    res.json({ message: "EMAIL VERIFIED SUCCESSFULLY" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
