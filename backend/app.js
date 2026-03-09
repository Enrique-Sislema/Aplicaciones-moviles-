require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3001;

// middlewares
app.use(express.json());

// routes
app.use('/api', require('./src/routes'));

// error handling middleware (should come after routes)
app.use(require('./src/middlewares/errorHandler'));

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
