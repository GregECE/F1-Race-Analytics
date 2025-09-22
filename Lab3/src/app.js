const express = require('express')
const path = require('path')
const fs = require('fs')
const articlesRouter = require('./routes/articles')

const app = express()
app.use(express.json())

app.get('/', (req, res) => {
  res.send(`
    <h1>Bienvenue !</h1>
    <p>Utilisez la route <code>/hello</code> avec un paramètre <code>name</code>.</p>
    <ul>
      <li><a href="/hello?name=maxime">/hello?name=maxime</a></li>
      <li><a href="/hello?name=alice">/hello?name=alice</a></li>
      <li><a href="/hello?name=bob">/hello?name=bob</a></li>
      <li><a href="/about">/about</a></li>
    </ul>
  `)
})

app.get('/hello', (req, res) => {
  const name = (req.query.name || '').toLowerCase()
  if (!name) return res.status(400).send('Paramètre "name" requis')

  if (name === 'maxime') {
    res.send(`
      <h1>Bonjour Maxime !</h1>
      <p>Je suis Maxime, étudiant en cybersécurité passionné par la sécurité informatique.</p>
    `)
  } else {
    res.send(`<h1>Bonjour ${req.query.name} !</h1>`)
  }
})

app.get('/about', (req, res) => {
  const filePath = path.join(__dirname, '../content/about.json')
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Erreur serveur: impossible de lire le fichier JSON')
    res.type('application/json').send(data)
  })
})

app.get('/:file', (req, res, next) => {
  const filePath = path.join(__dirname, '../content', `${req.params.file}.json`)
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) return next()
    res.type('application/json').send(data)
  })
})

app.use('/articles', articlesRouter)

module.exports = app
