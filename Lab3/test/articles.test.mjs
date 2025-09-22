import request from 'supertest'
import { expect } from 'chai'
import app from '../src/app.js'

describe('Articles API', function () {

  it('GET /articles should return an array', async function () {
    const res = await request(app).get('/articles')
    expect(res.status).to.equal(200)
    expect(res.body).to.be.an('array')
  })

  it('POST /articles should create a new article', async function () {
    const newArticle = {
      title: 'Test Article',
      content: 'Contenu du test.',
      author: 'Maxime'
    }

    const res = await request(app)
      .post('/articles')
      .send(newArticle)
      .set('Accept', 'application/json')

    expect(res.status).to.equal(201)
    expect(res.body).to.include.keys('id', 'title', 'content', 'author', 'date')
    expect(res.body.title).to.equal('Test Article')
  })

  it('GET /articles/:articleId should return a specific article', async function () {
    const resPost = await request(app)
      .post('/articles')
      .send({ title: 'Article 2', content: 'Deuxième article', author: 'Maxime' })
      .set('Accept', 'application/json')

    const articleId = resPost.body.id

    const resGet = await request(app).get(`/articles/${articleId}`)
    expect(resGet.status).to.equal(200)
    expect(resGet.body.id).to.equal(articleId)
    expect(resGet.body.title).to.equal('Article 2')
  })

})

describe('Comments API', function () {

  it('POST /articles/:articleId/comments should create a new comment', async function () {
    const resArticle = await request(app)
      .post('/articles')
      .send({ title: 'Article pour commentaires', content: 'Contenu', author: 'Maxime' })
      .set('Accept', 'application/json')

    const articleId = resArticle.body.id

    const newComment = {
      content: 'Super article !',
      author: 'Michel'
    }

    const resComment = await request(app)
      .post(`/articles/${articleId}/comments`)
      .send(newComment)
      .set('Accept', 'application/json')

    expect(resComment.status).to.equal(201)
    expect(resComment.body).to.include.keys('id', 'timestamp', 'content', 'author', 'articleId')
    expect(resComment.body.content).to.equal('Super article !')
    expect(resComment.body.articleId).to.equal(articleId)
  })

  it('GET /articles/:articleId/comments/:commentId should return a specific comment', async function () {
    const resArticle = await request(app)
      .post('/articles')
      .send({ title: 'Article commentaires', content: 'Contenu', author: 'Maxime' })
      .set('Accept', 'application/json')

    const articleId = resArticle.body.id

    const resCommentPost = await request(app)
      .post(`/articles/${articleId}/comments`)
      .send({ content: 'Commentaire test', author: 'Alice' })
      .set('Accept', 'application/json')

    const commentId = resCommentPost.body.id

    const resCommentGet = await request(app).get(`/articles/${articleId}/comments/${commentId}`)

    expect(resCommentGet.status).to.equal(200)
    expect(resCommentGet.body.id).to.equal(commentId)
    expect(resCommentGet.body.content).to.equal('Commentaire test')
  })

})