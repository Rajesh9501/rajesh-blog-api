
const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const auth = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

router.get('/', async (req,res)=>{
  const posts = await Post.find().populate('author','firstName lastName email').sort({ createdAt: -1 });
  res.json(posts);
});

router.get('/:id', async (req,res)=>{
  const p = await Post.findById(req.params.id).populate('author','firstName lastName email');
  if(!p) return res.status(404).json({message:'Not found'});
  res.json(p);
});

const validators = [ body('title').isLength({min:1}), body('content').isLength({min:1}) ];

router.post('/', auth, validators, (req,res)=>{
  const errors = validationResult(req); if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { title, content, tags=[] } = req.body;
  const post = new Post({ title, content, tags, author: req.user._id });
  post.save().then(p=> res.status(201).json(p)).catch(e=> res.status(500).json({message:'Error'}));
});

router.put('/:id', auth, validators, async (req,res)=>{
  const errors = validationResult(req); if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if(!updated) return res.status(404).json({message:'Not found'});
  res.json(updated);
});

router.delete('/:id', auth, async (req,res)=>{
  await Post.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

module.exports = router;
