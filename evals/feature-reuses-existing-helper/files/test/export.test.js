const test = require('node:test')
const assert = require('node:assert')
const { ordersCsv } = require('../src/export')

test('one row per order, quotes escaped', () => {
  const csv = ordersCsv([{ id: 7, customer: 'Toko "Maju"', total: 1250000 }])
  assert.equal(csv, '"Id","Customer"\n"7","Toko ""Maju"""')
})
