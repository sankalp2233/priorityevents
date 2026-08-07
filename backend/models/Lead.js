const mongoose = require('mongoose')
const s = new mongoose.Schema({ name:String, email:String, phone:String, eventType:String, eventDate:String, budget:String, message:String, source:{type:String,default:'contact_page'}, status:{type:String,enum:['new','contacted','converted','closed'],default:'new'} },{timestamps:true})
module.exports = mongoose.model('Lead', s)
