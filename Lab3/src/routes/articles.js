const express = require('express')
const router = express.Router()
const db = require('../db')
const { v4: uuid } = require('uuid')



router.get('/', (req, res) => {
  res.json(db.articles)
})

router.post('/', (req, res) => {
  const { title, content, author } = req.body
  if (!title || !content || !author) {
    return res.status(400).json({ error: 'title, content and author are required' })
  }

  const newArticle = {
    id: uuid(),
    title,
    content,
    author,
    date: new Date().toLocaleDateString()
  }

  db.articles.push(newArticle)
  res.status(201).json(newArticle)
})

router.get('/:articleId', (req, res) => {
  const article = db.articles.find(a => a.id === req.params.articleId)
  if (!article) return res.status(404).json({ error: 'Article not found' })
  res.json(article)
})



router.get('/:articleId/comments', (req, res) => {
  const comments = db.comments.filter(c => c.articleId === req.params.articleId)
  res.json(comments)
})

router.post('/:articleId/comments', (req, res) => {
  const { content, author } = req.body
  if (!content || !author) {
    return res.status(400).json({ error: 'content and author are required' })
  }

  const article = db.articles.find(a => a.id === req.params.articleId)
  if (!article) {
    return res.status(404).json({ error: 'Article not found' })
  }

  const newComment = {
    id: uuid(),
    timestamp: Date.now(),
    content,
    articleId: req.params.articleId,
    author
  }

  db.comments.push(newComment)
  res.status(201).json(newComment)
})

router.get('/:articleId/comments/:commentId', (req, res) => {
  const comment = db.comments.find(
    c =>
      c.articleId === req.params.articleId &&
      c.id === req.params.commentId
  )
  if (!comment) {
    return res.status(404).json({ error: 'Comment not found' })
  }
  res.json(comment)
})

module.exports = router
