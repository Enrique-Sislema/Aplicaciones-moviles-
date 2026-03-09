const { sayHello } = require('../services/helloService');

const hello = (req, res) => {
  const result = sayHello();
  res.json(result);
};

module.exports = { hello };