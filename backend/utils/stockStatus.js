const calculateStockStatus = (quantity) => {
  if (quantity > 10) return 'available';
  if (quantity >= 1 && quantity <= 10) return 'limited';
  return 'out_of_stock';
};

module.exports = { calculateStockStatus };
