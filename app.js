require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');
const authRouter = require('./router/auth');
const User = require('./models/user');

// Swagger cấu hình
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();

mongoose.connect(process.env.MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
    .then(() => console.log('Kết nối MongoDB thành công!'))
    .catch((err) => console.error('Lỗi kết nối MongoDB:', err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Kích hoạt EJS view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Cấu hình session với MongoDB
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI,
        collectionName: 'sessions'
    }),
    cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 // 1 giờ
    }
}));

app.use('/auth', authRouter);

// Trang chủ: render giao diện Bootstrap bằng EJS
app.get('/', (req, res) => {
    res.render('index');
});

// Route bảo vệ: /profile
/**
 * @swagger
 * /profile:
 *   get:
 *     summary: Lấy thông tin user đang đăng nhập
 *     responses:
 *       200:
 *         description: User profile
 *       401:
 *         description: Chưa đăng nhập
 */
app.get('/profile', async(req, res) => {
    if (!req.session.userId) return res.status(401).json({ error: 'Chưa đăng nhập' });
    const user = await User.findById(req.session.userId).select('-password');
    res.json(user);
});

// Swagger cấu hình
const swaggerOptions = {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'NodeJS Session API',
            version: '1.0.0',
            description: 'API mô tả bằng Swagger',
        },
        servers: [{ url: `http://localhost:${process.env.PORT || 3000}` }],
    },
    apis: ['./router/*.js', './app.js'],
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server chạy tại http://localhost:${PORT}`);
});