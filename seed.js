// seed.js
const faker = require('faker');
// Connect to DB, then:
for (let i = 0; i < 150; i++) {
  const product = new Product({
    name: faker.commerce.productName(),
    price: faker.commerce.price(),
    imageUrl: `https://picsum.photos/200/300?random=${i}`, // Placeholder images
    description: faker.commerce.productDescription(),
  });
  await product.save();
}