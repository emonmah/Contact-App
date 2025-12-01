const express = require('express')
const mongoose = require('mongoose')
const router = require('./router')
const app = express()

app.use(express.json())
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended: true}))
app.use('/user', router)
// const Schema = mongoose.Schema
// const testSchema = new Schema({
//     name: String
// })
// const  Test = mongoose.model('Test', testSchema)

app.get('/', (req, res)=>{
    res.send('My Project')
})
mongoose.connect("mongodb+srv://<dbname>:<dbpass>@cluster0.aiaanew.mongodb.net/sample_mflix")
  .then(() => app.listen(3000,()=>console.log("MongoDB connected")))
  .catch(err => console.log(err));

