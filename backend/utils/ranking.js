const rankPharmacies = (pharmacies) => {
  const stockWeight = {
    'available': 3,
    'limited': 2,
    'out_of_stock': 1
  };

  return pharmacies.sort((a, b) => {
    // 1. Sort by stock availability primarily
    if (stockWeight[a.stockStatus] !== stockWeight[b.stockStatus]) {
      return stockWeight[b.stockStatus] - stockWeight[a.stockStatus];
    }
    
    // 2. If stock same, sort by nearest distance
    if (a.distanceKm !== b.distanceKm) {
      return a.distanceKm - b.distanceKm;
    }
    
    // 3. Finally by rating
    return b.rating - a.rating;
  });
};

module.exports = { rankPharmacies };
