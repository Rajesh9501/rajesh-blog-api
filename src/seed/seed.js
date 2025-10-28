
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

async function run(){
  const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/blog_pdf';
  await mongoose.connect(MONGO);
  await User.deleteMany({}); await Post.deleteMany({});
  const pass = await bcrypt.hash('AuthorPass123',10);
  const user = await User.create({ firstName:'Author', lastName:'One', email:'author@example.com', password: pass });
  for(let i=1;i<=8;i++){
    await Post.create({ title:`Seed Post ${i}`, content:'This is seeded content', author: user._id, tags:['seed','sample'] });
  }
  console.log('Seed complete'); process.exit(0);
}

run().catch(e=>{ console.error(e); process.exit(1); });
