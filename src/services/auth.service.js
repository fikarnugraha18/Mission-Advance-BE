const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const nodemailer = require("nodemailer");
const db = require("../config/db");

const sendEmail = async (email, token) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Verify Email",
    html: `<a href="http://localhost:3000/verify-email/${token}">Verify Email</a>`,
  });
};

exports.registerUser = async (data) => {
  const { fullname, username, email, password } = data;

  const hashedPassword = await bcrypt.hash(password, 10);
  const token = uuidv4();

  await db.query(
    `INSERT INTO users (fullname, username, email, password, verification_token)
     VALUES (?, ?, ?, ?, ?)`,
    [fullname, username, email, hashedPassword, token]
  );

  // await sendEmail(email, token);
};

exports.loginUser = async (email, password) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  if (rows.length === 0) {
    throw new Error("Invalid email or password");
  }

  const user = rows[0];

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return token;
};

exports.verifyEmail = async (token) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE verification_token = ?",
    [token]
  );

  if (rows.length === 0) {
    throw new Error("Invalid Verification Token");
  }

  await db.query(
    "UPDATE users SET is_verified = true, verification_token = NULL WHERE id = ?",
    [rows[0].id]
  );
};
