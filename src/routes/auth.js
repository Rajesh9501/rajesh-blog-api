
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.post('/register', async (req,res)=>{
  const { firstName, lastName, email, password } = req.body;
  if(!email || !password) return res.status(400).json({message:'email & password required'});
  const exists = await User.findOne({ email });
  if(exists) return res.status(400).json({message:'Email in use'});
  const hash = await bcrypt.hash(password,10);
  const user = await User.create({ firstName, lastName, email, password:hash });
  const access = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '15m' });
  const refresh = jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET || 'refreshdev', { expiresIn: '7d' });
  user.refreshToken = refresh; await user.save().catch(()=>{});
  res.status(201).json({ accessToken: access, refreshToken: refresh, user: { id: user._id, email: user.email } });
});

router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if(!user) return res.status(400).json({message:'Invalid credentials'});
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(400).json({message:'Invalid credentials'});
  const access = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '15m' });
  const refresh = jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET || 'refreshdev', { expiresIn: '7d' });
  res.json({ accessToken: access, refreshToken: refresh });
});

module.exports = router;
