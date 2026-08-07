const router = require('express').Router()
const Lead = require('../models/Lead')
const auth = require('../middleware/auth')
router.post('/', async (req,res) => { try { res.status(201).json(await Lead.create(req.body)) } catch(e){ res.status(400).json({message:e.message}) } })
router.get('/', auth, async (req,res) => { res.json(await Lead.find().sort('-createdAt')) })
router.patch('/:id', auth, async (req,res) => { res.json(await Lead.findByIdAndUpdate(req.params.id, req.body, {new:true})) })
router.delete('/:id', auth, async (req,res) => { await Lead.findByIdAndDelete(req.params.id); res.json({message:'Deleted'}) })
module.exports = router
