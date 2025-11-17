import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

/**
 * Middleware global de seguridad.
 * Acá van headers de seguridad, rate limiting, etc.   
 */
export const securityMiddleware = (app) => {
    app.use(helmet({
        crossOriginOpenerPolicy: false,
        crossOriginEmbedderPolicy: false,
        frameguard: false,
    }))
    // rate limiting
    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000, // 15 min
        max: 100,                 // limit por IP
        standardHeaders: true,
        legacyHeaders: false
    });
    app.use(limiter);
}