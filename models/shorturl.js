const mongoose = require('mongoose')
const {nanoid} = require('nanoid')

const schema = new mongoose.Schema({
    fullurl: {
        type: String,
        required: true
    },
    shorturl: {
        type: String,
        required: true,
        default: nanoid(7)
    },
    clicks: {
        type: Number,
        required: true,
        default: 0
    }
})

module.exports = mongoose.model('ShortUrl', schema)