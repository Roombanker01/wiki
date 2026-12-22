const {hiddenProducts} = require('./tr.json');
function filterItems(items) {
  return items.flatMap(item => {
    if (item.items) {
      const children = filterItems(item.items);
      return children.length ? [{...item, items: children}] : [];
    }
    return hiddenProducts.some(id => item.id?.includes('/'+id+'/')) ? [] : [item];
  });
}
module.exports = Object.fromEntries(Object.entries(require('../sidebars')).map(([k,v])=>[k,filterItems(v)]));
