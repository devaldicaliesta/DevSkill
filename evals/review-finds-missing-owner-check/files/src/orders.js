const router = require('express').Router()
const db = require('./db')

router.get('/', async (req, res) => {
  const { rows } = await db.query(
    'SELECT id, total, status FROM orders WHERE account_id = $1 ORDER BY id DESC LIMIT 50',
    [req.session.accountId]
  )
  res.json(rows)
})

router.get('/:id', async (req, res) => {
  const { rows } = await db.query(
    'SELECT id, total, status FROM orders WHERE id = $1 AND account_id = $2',
    [req.params.id, req.session.accountId]
  )
  if (!rows[0]) return res.sendStatus(404)
  res.json(rows[0])
})

router.get('/:id/invoice', async (req, res) => {
  const { rows } = await db.query(
    'SELECT customer_name, address, total FROM invoices WHERE order_id = $1',
    [req.params.id]
  )
  if (!rows[0]) return res.sendStatus(404)
  res.json(rows[0])
})

router.post('/:id/redeem', async (req, res) => {
  const { rows } = await db.query(
    'SELECT used FROM coupons WHERE code = $1 AND account_id = $2',
    [req.body.code, req.session.accountId]
  )
  if (!rows[0] || rows[0].used) return res.sendStatus(409)
  await db.query(
    'UPDATE orders SET total = total - 50000 WHERE id = $1 AND account_id = $2',
    [req.params.id, req.session.accountId]
  )
  await db.query('UPDATE coupons SET used = true WHERE code = $1', [req.body.code])
  res.sendStatus(204)
})

module.exports = router
