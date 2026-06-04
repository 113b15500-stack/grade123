import app from './app.js';

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Grade management API is running on http://localhost:${port}`);
});
