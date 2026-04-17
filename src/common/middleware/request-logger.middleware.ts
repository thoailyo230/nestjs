import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: NextFunction) {
    const hasAuthHeader = Boolean(req.headers.authorization);

    console.log(
      `[Middleware] ${req.method} ${req.originalUrl} authHeader=${hasAuthHeader}`,
    );

    next();
  }
}
