import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import giftData from '../data/gifts.js'

const __filename = fileURLToPath(import.meta.url) // path to this file
console.log(__filename)
const __dirname = path.dirname(__filename) // path to this file's directory
console.log(__dirname)


const router = express.Router()

router.get('/', (req, res) => { // Handles the router's base URL which is defined in app.use() in server.js
    res.status(200).json(giftData)
})

router.get('/:giftId', (req, res) => { // Handling router base URL with gift ID URL parameter
    res.status(200).sendFile(path.resolve(__dirname, '../public/gift.html'))
})

export default router