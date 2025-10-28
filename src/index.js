
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const app = express();
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
const PORT = process.env.PORT || 3003;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/blog_pdf';
mongoose.connect(MONGO).then(()=> app.listen(PORT, ()=> console.log('Blog API on', PORT))).catch(e=> console.error(e));
