"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const responseController_1 = require("./controllers/responseController");
const authRouter_1 = __importDefault(require("./routers/authRouter"));
const userRouter_1 = __importDefault(require("./routers/userRouter"));
const rateLimiter_1 = __importDefault(require("./middlewares/rateLimiter"));
const categoryRouter_1 = __importDefault(require("./routers/categoryRouter"));
const productRouter_1 = __importDefault(require("./routers/productRouter"));
const mediaRouter_1 = __importDefault(require("./routers/mediaRouter"));
const app = (0, express_1.default)();
app.use((0, cookie_parser_1.default)());
// // Middleware to parse URL-encoded data (from standard HTML forms)
// app.use(express.urlencoded({ extended: true }));
app.use(express_1.default.json());
app.use('/static', express_1.default.static('public')); // Serve static files
// <!-- Routes -->
app.get("/", (req, res) => {
    res.send("What's up, buddy!");
});
app.use("/api/auth", rateLimiter_1.default, authRouter_1.default);
app.use("/api/users", userRouter_1.default);
app.use("/api/category", categoryRouter_1.default);
app.use("/api/products", productRouter_1.default);
app.use("/api/media", mediaRouter_1.default);
// <!-- Invalid route -->
app.all('*', (req, res) => {
    res.send('Requested resource not found!');
});
// <!-- Global Error Handling Middleware -->
app.use((err, req, res, next) => {
    // <!-- Media file size error -->
    if (err.code === "LIMIT_FILE_SIZE") {
        return (0, responseController_1.errorResponse)(res, {
            statusCode: 400,
            message: "File too large (max size: image 1MB, video 2MB)",
        });
    }
    return (0, responseController_1.errorResponse)(res, {
        statusCode: err.status,
        message: err.message,
    });
});
exports.default = app;
