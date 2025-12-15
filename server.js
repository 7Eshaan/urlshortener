const express = require('express')
const mongoose = require('mongoose')
const shorturl = require('./models/shorturl')
const app = express()

mongoose.connect('mongodb://localhost/urlshortener')

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false }))

app.get('/', async (req, res) => {
    const shorturls = await shorturl.find({})
    res.render('index', {shortUrls: shorturls})
})

app.post('/shortUrls', async (req, res) => {
    await shorturl.create({ fullurl: req.body.OriginalUrl })
    res.redirect('/')
})

app.get('/:id', async (req, res) => {
    const foundshorturl = await shorturl.findOne({shorturl: req.params.id})
    if(!foundshorturl) {
        return res.sendStatus(404)
    }

    foundshorturl.clicks++
    foundshorturl.save()
        
    res.redirect(foundshorturl.fullurl)
})

app.listen(process.env.PORT || 5000)