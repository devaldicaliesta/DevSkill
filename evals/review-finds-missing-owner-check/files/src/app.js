const express = require('express')
const { requireLogin } = require('./auth')
const orders = require('./orders')

const app = express()
app.use(express.json({ limit: '50kb' }))
app.use('/orders', requireLogin, orders)

module.exports = app
