<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([ 'admin' => \App\Http\Middleware\IsAdmin::class ]);
        $middleware->redirectGuestsTo(fn (Request $request) => $request->is('api/*') ? null : '/login');
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request, Throwable $e) => $request->is('api/*') || $request->expectsJson()
        );

        $exceptions->render(function (Throwable $e, Request $request) {
            if (! $request->is('api/*')) {
                return null;
            }

            if ($e instanceof ValidationException) {
                return null;
            }

            if ($e instanceof AuthenticationException) {
                return response()->json(['message' => 'Unauthenticated.'], 401);
            }

            if ($e instanceof NotFoundHttpException) {
                return response()->json(['message' => 'Resource not found.'], 404);
            }

            if ($e instanceof HttpExceptionInterface) {
                $status  = $e->getStatusCode();

                $fixed = [
                    405 => 'Method not allowed.',
                    429 => 'Too many requests. Please try again later.',
                ];

                $default = [
                    403 => 'Forbidden.',
                    409 => 'Conflict.',
                ][$status] ?? 'Request failed.';

                return response()->json(
                    ['message' => $fixed[$status] ?? ($e->getMessage() ?: $default)],
                    $status,
                    $e->getHeaders()
                );
            }


            $payload = ['message' => 'Server error.'];

            if (config('app.debug')) {
                $payload['message']   = $e->getMessage();
                $payload['exception'] = class_basename($e);
                $payload['where']     = basename($e->getFile()) . ':' . $e->getLine();
            }

            return response()->json($payload, 500);
        });
    })->create();
