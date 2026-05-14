const app = require('./app');
const sequelize = require('./config/database');
const { ensureDefaultAdmin } = require('./utils/seedAdmin');

sequelize
  .sync()
  .then(async () => {
    await ensureDefaultAdmin();
    console.log('Tables synced');

    app.listen(4000, () => {
      console.log('Server running on port 4000');
    });
  })
  .catch((error) => {
    console.error('Database error:', error);
  });
