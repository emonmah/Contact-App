const Contact = require('./contact')

const getAllContacts = async(req, res)=>{
    try{
        const users = await Contact.find()
        res.render('index', {users, error:{}})
    }catch(err){
        res.status(500).send({
            message:"Error fatching contacts"
        })
    }
}
const getContact = async(req, res)=>{
    try{
        let {id} = req.params
        const contact = await Contact.findById(id)
        res.json(contact)
    }catch(err){
        res.status(500).json({
            message:"Error to find id"
        }
        )
    }
}
const createContact = async(req, res)=>{
    try{
        let {name, phone, email, id} = req.body
        let error = {}
        if(!name){
            error.name = 'Provide name'
        }
        if(!phone){
            error.phone = 'Provide phone'
        }
        if(!email){
            error.email = 'Provide email'
        }
        let isError = Object.keys(error).length > 0
        if(isError){
            const users = await Contact.find()
            return res.render('index', {users, error})
        }
        if(id){
            const updated = await Contact.findOneAndUpdate(
                {_id: id},
                {$set:{
                    name, phone, email
                }}
            )
            const users = await Contact.find()
            res.render('index', {users, error:{}})
        }else{
        const newContact = await Contact({name, phone, email}).save()
        const users = await Contact.find()
        return res.render('index', {users, error:{}})
        }
        }catch(err){
        res.status(500).json({
            message:"Error in db",
            Error: err
        })
    }
}
const updateContact = async(req, res)=>{
    try{
        let { id } = req.params
        id = id.trim()
        let {name, phone, email} = req.body
        const updated = await Contact.findOneAndUpdate(
            {_id: id},
            {$set:{name, phone, email}},
            {new: true}
        )
        if (!updated) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }
        res.json(updated)
    }catch(err){
        res.status(500).json({
            message:"Error in db",
            error: err.message
        })
    }
}
const deleteContact = async(req, res)=>{
    try{
        let {id} = req.params
        const deleted = await Contact.findOneAndDelete({_id: id})
        const users = await Contact.find()
        return res.render('index',{users, error:{}})
    }catch(err){
        res.status(500).json({
            message:"Error in db",
            error: err.message
        })
    }
}

module.exports = {
    getAllContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact
}