const users = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.registerController = async (req, res, next) => {
  try {
    const { username, email, password } = req.body
    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required", data: null })
    }
    const existingUser = await users.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists, please login", data: null })
    }
    const hashed = await bcrypt.hash(password, 10)
    const newUser = await users.create({ username, email, password: hashed })
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: { _id: newUser._id, username: newUser.username, email: newUser.email }
    })
  } catch (error) {
    next(error)
  }
}

exports.loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password required", data: null })
    }
    const user = await users.findOne({ email })
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found, please register", data: null })
    }
    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid credentials", data: null })
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET)
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: { token, user: { _id: user._id, username: user.username, email: user.email } }
    })
  } catch (error) {
    next(error)
  }
}