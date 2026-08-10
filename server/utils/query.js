const makeQuery = (query, allowed = []) => {
  const filter = {};
  if (query.q) filter.$text = { $search: query.q };
  allowed.forEach((key) => { if (query[key]) filter[key] = key === 'category' ? query[key] : query[key]; });
  if (query.minPrice || query.maxPrice) filter.price = { ...(query.minPrice && { $gte: Number(query.minPrice) }), ...(query.maxPrice && { $lte: Number(query.maxPrice) }) };
  return filter;
};
module.exports = makeQuery;
