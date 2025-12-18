import express from "express";
import cors from "cors";
import helmet, { crossOriginEmbedderPolicy } from "helmet";
import dotenv from "dotenv";
import proxyRoutes from './routes/proxy';
import { gatewayAuth } from "./middleware/auth";
import { createErrorResponse } from "../../shared/utils";

// load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// trust proxy (important for reverse proxies)
app.set("trust proxy", 1);

// setup middleware
app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000", // Frontend
    credentials: process.env.CORS_CREDENTIALS === "true",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-types", "Authorization", "x-user-id", 'x-user-email'],
}));

app.use(helmet({
    crossOriginEmbedderPolicy: false,
}
));


// auth middleware
app.use(gatewayAuth);

// setup proxy routes
app.use(proxyRoutes);

// parse JSON bodies
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Global error handler
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.log("Unhandled error: ", error);

    if (!res.headersSent) {
        res.status(error.statusCode || 500).json(createErrorResponse(error.message || "Internal Error"));
    }
});


const server = app.listen(PORT, () => {
    console.log(`API Gateway is running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV}`);
    console.log(`Gateway URL: http://localhost:${PORT}`);
    console.log(`Healt check: http://localhost:${PORT}/health`);
    console.log("");
    console.log("Available enpoints:");
    console.log(`Auth Service: http://localhost:${PORT}/api/auth`);
    console.log(`User Service: http://localhost:${PORT}/api/users`);
    console.log(`Notes Service: http://localhost:${PORT}/api/notes`);
    console.log(`Tags Service: http://localhost:${PORT}/api/tags`);
    console.log("");
})

const shutdown = () => {
    console.log("Shutting down API Gateway...       ");
    server.close(() => {
        console.log(`API Gateway has been shut down`);
        process.exit(0);
    });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
process.on("beforeExit", shutdown);

export default app;
