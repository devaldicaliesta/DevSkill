const cell = (value) => `"${String(value).replace(/"/g, '""')}"`

exports.ordersCsv = (orders) =>
  [['Id', 'Customer'], ...orders.map((o) => [o.id, o.customer])]
    .map((row) => row.map(cell).join(','))
    .join('\n')
