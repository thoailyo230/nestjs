import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();
    const now = Date.now();

    console.log(
      `[Interceptor before] ${request.method} ${request.url} starting...`,
    );

    return next.handle().pipe(
      tap(() => {
        console.log(
          `[Interceptor after] ${request.method} ${request.url} ${Date.now() - now}ms`,
        );
      }),
    );
  }
}
