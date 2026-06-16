const users = require('../models/usermodel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const mail = require('../utils/gmail');

require('dotenv').config();

exports.register = async (req, res) => {
  try {
    const { username, password, email, role } = req.body;

    if (!username || !password || !email || !role) {
      return res.status(400).json({
        msg: 'Missing fields'
      });
    }

    const checkUser = await users.findOne({
      $or: [
        { username },
        { email }
      ]
    });

    if (checkUser) {
      return res.status(400).json({
        msg: 'User already exists'
      });
    }

    const hashpassword = await bcrypt.hash(password, 10);

    await users.create({
      username,
      password: hashpassword,
      email,
      role
    });

    const payload = {
      user: username,
      emailid: email,
      role
    };

    const token = jwt.sign(
      payload,
      process.env.SECRET_KEY,
      { expiresIn: '9h' }
    );

    await mail(email, username);

    res.status(201).json({
      msg: 'Registration successful',
      token
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        msg: 'Missing fields'
      });
    }

    const checkuser = await users.findOne({
      username
    });

    if (!checkuser) {
      return res.status(404).json({
        msg: 'User not found'
      });
    }

    const ishashverified = await bcrypt.compare(
      password,
      checkuser.password
    );

    if (!ishashverified) {
      return res.status(401).json({
        msg: 'Invalid username or password'
      });
    }

    const payload = {
      user: checkuser.username,
      emailid: checkuser.email,
      role: checkuser.role
    };

    const token = jwt.sign(
      payload,
      process.env.SECRET_KEY,
      {
        expiresIn: '1h'
      }
    );

    res.status(200).json({
      msg: 'Login successful',
      token
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};