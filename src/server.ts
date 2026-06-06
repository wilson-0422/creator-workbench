import express from 'express';
import session from 'express-session';
import path from 'path';
import { APP_PORT, APP_SECRET } from './config/app';
import { initializeDatabase } from './config/database';
import routes from './routes/index';
import fs from 'fs';
import { UPLOAD_DIR } from './config/app';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

app.use(session({
  secret: APP_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

app.use(routes);

initializeDatabase();

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

app.listen(APP_PORT, () => {
  console.log(`创作者协作工作台已启动: http://localhost:${APP_PORT}`);
});

export default app;
