const url = require('url')
const qs = require('querystring')
const fs = require('fs')
const path = require('path')

module.exports = {
  serverHandle: function (req, res) {
    const route = url.parse(req.url)
    const pathname = route.pathname
    const params = qs.parse(route.query)

    if (pathname === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html' })
      res.write('<h1>Bienvenue !</h1>')
      res.write('<p>Utilisez la route <code>/hello</code> avec un paramètre <code>name</code> dans l\'URL.</p>')
      res.write('<ul>')
      res.write('<li><a href="/hello?name=maxime">/hello?name=maxime</a></li>')
      res.write('<li><a href="/hello?name=alice">/hello?name=alice</a></li>')
      res.write('<li><a href="/hello?name=bob">/hello?name=bob</a></li>')
      res.write('<li><a href="/about">/about</a></li>')
      res.write('</ul>')
      res.end()

    } else if (pathname === '/hello' && 'name' in params) {
      const name = params['name']
      res.writeHead(200, { 'Content-Type': 'text/html' })

      if (name.toLowerCase() === 'maxime') {
        res.write('<h1>Bonjour Maxime !</h1>')
        res.write('<p>Je suis Maxime, étudiant en cybersécurité passionné par la sécurité informatique.</p>')
      } else {
        res.write(`<h1>Bonjour ${name} !</h1>`)
      }
      res.end()

    } else if (pathname === '/about') {
      const filePath = path.join(__dirname, 'content', 'about.json')

      fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain' })
          res.write('Erreur serveur: impossible de lire le fichier JSON')
          res.end()
          return
        }

        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.write(data)
        res.end()
      })

    } else if (/^\/[\w-]+$/.test(pathname)) {
      const fileName = pathname.slice(1) + '.json'  
      const filePath = path.join(__dirname, 'content', fileName)

      fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
          res.writeHead(404, { 'Content-Type': 'text/plain' })
          res.write('404 Not Found')
          res.end()
          return
        }

        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.write(data)
        res.end()
      })

    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' })
      res.write('404 Not Found')
      res.end()
    }
  }
}
