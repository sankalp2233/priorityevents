require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const app = express()
app.use(cors({ origin: process.env.CLIENT_URL || '*' }))
app.use(express.json())

app.use('/api/auth',         require('./routes/auth'))
app.use('/api/leads',        require('./routes/leads'))
app.use('/api/services',     require('./routes/services'))
app.use('/api/portfolio',    require('./routes/portfolio'))
app.use('/api/gallery',      require('./routes/gallery'))
app.use('/api/testimonials', require('./routes/testimonials'))
app.use('/api/team',         require('./routes/team'))
app.use('/api/blogs',        require('./routes/blogs'))
app.use('/api/packages',     require('./routes/packages'))

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server on port ${PORT}`))
