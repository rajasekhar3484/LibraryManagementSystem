const express = require('express');
const sequelize = require('./config/db');
const User = require('./models/User');
const Stats = require('./models/Stats');
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);

sequelize.sync({ alter: true }).then(() => {
  console.log('MySQL DB connected');
  app.listen(process.env.PORT || 3000, () =>
    console.log(`Server running on port ${process.env.PORT}`)
  );
});
