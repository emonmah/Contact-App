const {Schema, model} = require('mongoose')

const contactSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength:2,
        maxlength:14
    },
    phone:{
        type: String,
        required: true,
        minlength: 11
    },
    email: {
        type: String,
        require: true,
        unique: true  
    }
})

const Contact = model('Contacts', contactSchema)

module.exports = Contact