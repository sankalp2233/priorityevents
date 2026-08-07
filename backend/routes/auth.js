const router = require('express').Router()
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const auth = require('../middleware/auth')
router.post('/login', async (req,res) => {
  try {
    const user = await User.findOne({email:req.body.email})
    if (!user || !(await user.comparePassword(req.body.password))) return res.status(401).json({message:'Invalid credentials'})
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:'7d'})
    res.json({token, admin:{id:user._id, name:user.name, email:user.email}})
  } catch(e){ res.status(500).json({message:e.message}) }
})
router.get('/me', auth, async (req,res) => {
  res.json({admin: await User.findById(req.user.id).select('-password')})
})
module.exports = router
