const mongoose = require('mongoose'), bcrypt = require('bcryptjs')
const s = new mongoose.Schema({ name:{type:String,required:true}, email:{type:String,required:true,unique:true}, password:{type:String,required:true}, role:{type:String,default:'admin'} }, {timestamps:true})
s.pre('save', async function(){ if(this.isModified('password')) this.password = await bcrypt.hash(this.password,12) })
s.methods.comparePassword = function(p){ return bcrypt.compare(p, this.password) }
module.exports = mongoose.model('User', s)
