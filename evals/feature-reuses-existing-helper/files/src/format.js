exports.rupiah = (amount) => 'Rp' + String(amount).replace(/\B(?=(\d{3})+$)/g, '.')
