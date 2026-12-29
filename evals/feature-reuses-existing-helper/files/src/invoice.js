const { rupiah } = require('./format')

exports.invoiceLine = (order) => `${order.customer}: ${rupiah(order.total)}`
