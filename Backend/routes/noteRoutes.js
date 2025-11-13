const express = require('express')

const { createNotes, getAllNotes, updatedNotes, delteNotes, } = require
('../Controllers/notesCtrl')

const noteRoutes = express.Router()

noteRoutes.post('/create',createNotes)
noteRoutes.get('/getNotes', getAllNotes)
noteRoutes.put('/updateNotes/:id',updatedNotes)
noteRoutes.delete('/deleteNote/:id', delteNotes)

module.exports = noteRoutes
