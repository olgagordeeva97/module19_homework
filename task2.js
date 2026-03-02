function hasProperty(propName, obj) {
  return obj.hasOwnProperty(propName);
}

const car = {
  brand: 'Toyota',
  model: 'Camry',
  year: 2020
};

console.log(hasProperty('brand', car));
console.log(hasProperty('color', car));