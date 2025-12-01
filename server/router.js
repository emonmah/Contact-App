const express = require('express')
const {getAllContacts, getContact, createContact, updateContact, deleteContact
        } = require('./controller')

const router = express.Router()

router.get('/', getAllContacts)

router.get('/:id', getContact)

router.post('/', createContact)

router.put('/:id', updateContact)

router.get('/delete/:id', deleteContact)


module.exports = router