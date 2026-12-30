# ABRID — Backend API

REST API for **ABRID**, a vehicle rental platform (cars, bikes, bicycles, scooters), built with Laravel.

Customers browse vehicles, pick a date range, confirm the reservation and pay (simulated card payment). Admins manage the catalog and follow all reservations from a dashboard.

## Features

- **Authentication** with Laravel Sanctum bearer tokens. Two roles: `user` and `admin`.
- **Catalog**: categories, vehicles with filters, multiple images per vehicle with a primary image, `is_hero` (max 3) and `is_popular` flags.
- **Reservations**: date range, availability check, server-side price calculation, 15-minute payment hold, cancellation.
- **Simulated card payment** that confirms the reservation.
- **Reviews** (one per completed reservation) with a rating summary and admin moderation.
- **Admin**: manage vehicles, categories and images; list reservations with customer and payment status; statistics; moderate reviews.
- **Scheduler**: expires unpaid reservations and completes finished ones.
- Unified JSON error format and CORS for the React frontend.

## Requirements

- PHP 8.4 (see `composer.json` for the exact constraint)
- Composer
- MySQL 8 or MariaDB
- Git

## Installation

```bash
git clone <repository-url>
cd abrid/backend

composer install
cp .env.example .env
php artisan key:generate
```

Create the database:

```bash
mysql -u root -p -e "CREATE DATABASE abrid_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

Edit `.env` (database credentials, admin account, CORS origins), then:

```bash
php artisan migrate:fresh --seed
php artisan storage:link
php artisan serve
```

The API is now available at `http://127.0.0.1:8000/api/v1`.

> `migrate:fresh` drops every table. Use it in development only.

## Environment variables

| Variable | Description |
|---|---|
| `APP_URL` | Base URL of the API. Image links are built from it (`http://127.0.0.1:8000` locally) |
| `DB_*` | Database connection |
| `CORS_ALLOWED_ORIGINS` | Comma-separated frontend origins, e.g. `http://localhost:5173,http://127.0.0.1:5173` |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin account created by the seeder |

Never commit `.env`. Only `.env.example` (with placeholder values) is tracked.

## Test accounts (local seeding only)

| Role | Email | Password |
|---|---|---|
| Admin | `ADMIN_EMAIL` from `.env` | `ADMIN_PASSWORD` from `.env` |
| User | `user@abrid.test` | `password` |

The seeder also creates 4 categories (Car, Bike, Bicycle, Scooter) and 11 vehicles with images.

## Scheduler

`php artisan reservations:sync` runs every minute and:

- sets `pending_payment` reservations whose hold has expired to `expired`;
- sets `confirmed` reservations whose end date has passed to `completed`.

Development:

```bash
php artisan schedule:work
```

Production: add one cron entry.

```
* * * * * cd /path/to/backend && php artisan schedule:run >> /dev/null 2>&1
```

## Business rules

- Dates use `YYYY-MM-DD`. `end_date` must be after `start_date`. Price = nights × price per day (from 10 to 13 = 3 days).
- A vehicle is unavailable if a `confirmed` reservation, or a `pending_payment` reservation still on hold, overlaps the requested dates. A reservation may start on the day another one ends.
- The price, the user and the hold expiry are computed by the server, never taken from the request.
- Reservation statuses: `pending_payment` → `confirmed` → `completed`, or `cancelled` / `expired`.
- A confirmed reservation can be cancelled only before its start date.
- A vehicle with reservations cannot be deleted. Set its status to `hidden` instead.
- At most 3 vehicles can have `is_hero = true`.
- Only the owner of a `completed` reservation can review it, once.

### Payment test cards

| Card number | Result |
|---|---|
| `4242 4242 4242 4242` | Success, reservation becomes `confirmed` |
| `4000 0000 0000 0002` | Declined (402), reservation stays `pending_payment` |
| Any other number | Invalid card (402) |

Card numbers and CVV are never stored. Failed attempts are recorded in `payments` with status `failed`.

## API overview

Base URL: `/api/v1`. Send `Accept: application/json` and `Authorization: Bearer <token>` for protected routes. Do not use `withCredentials`.

### Public

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register`, `/login` | Create an account / get a token (login: 5 per minute) |
| GET | `/categories` | List categories |
| GET | `/vehicles` | List vehicles. Filters: `category`, `search`, `min_price`, `max_price`, `seats`, `transmission`, `fuel_type`, `is_hero`, `is_popular`, `per_page` |
| GET | `/vehicles/{id}` | Vehicle details |
| GET | `/vehicles/{id}/quote?start_date=&end_date=` | Price and availability |
| GET | `/vehicles/{id}/reviews` | Reviews with `summary` (average, count) |

### Authenticated user

| Method | Endpoint | Description |
|---|---|---|
| POST | `/logout` | Revoke the current token |
| GET | `/me` | Current user |
| GET / POST | `/reservations` | My reservations / create one |
| GET | `/reservations/{id}` | Reservation details (owner only) |
| PATCH | `/reservations/{id}/cancel` | Cancel |
| POST | `/reservations/{id}/pay` | Simulated payment (10 per minute) |
| POST | `/reservations/{id}/review` | Rate a completed reservation (`rating` 1-5, optional `comment`) |

### Admin (prefix `/admin`)

| Method | Endpoint | Description |
|---|---|---|
| POST / PUT / DELETE | `/admin/vehicles`, `/admin/vehicles/{id}` | Manage vehicles |
| POST | `/admin/vehicles/{id}/images` | Upload images (`images[]`, max 10, 2MB each) |
| PATCH | `/admin/vehicle-images/{id}/primary` | Set the primary image |
| DELETE | `/admin/vehicle-images/{id}` | Delete an image |
| POST / PUT / DELETE | `/admin/categories`, `/admin/categories/{id}` | Manage categories |
| GET | `/admin/reservations` | List. Filters: `status`, `vehicle_id`, `user_id`, `search`, `date_from`, `date_to`, `per_page` |
| GET | `/admin/reservations/{id}` | Details with customer and all payment attempts |
| GET | `/admin/stats` | Reservations by status, revenue, vehicles, users |
| GET / PATCH | `/admin/reviews`, `/admin/reviews/{id}` | List / hide or approve a review |


## Response format

- One resource: `{ "data": { ... } }`
- List: `{ "data": [ ... ], "links": { ... }, "meta": { ... } }`
- Errors are always JSON:

| Code | Body |
|---|---|
| 401 | `{ "message": "Unauthenticated." }` |
| 403 | `{ "message": "..." }` |
| 404 | `{ "message": "Resource not found." }` |
| 405 | `{ "message": "Method not allowed." }` |
| 409 | `{ "message": "..." }` (conflict: vehicle already reserved, review already sent...) |
| 402 | `{ "message": "...", "payment": { ... } }` (card declined) |
| 422 | `{ "message": "...", "errors": { "field": ["..."] } }` |
| 429 | `{ "message": "Too many requests. Please try again later." }` |
| 500 | `{ "message": "Server error." }` (details only when `APP_DEBUG=true`) |

## Project structure

```
app/Http/Controllers/Api   Controllers (thin)
app/Http/Requests          Input validation
app/Http/Resources         JSON response shapes
app/Http/Middleware        IsAdmin
app/Services               Pricing, Availability, Reservation, Payment
app/Console/Commands       SyncReservations
database/seeders           Seeders and seed images
routes/api.php             API routes
routes/console.php         Scheduler
```

## Git workflow

- `main`: stable version.
- One branch per feature (`feat/...`), then a Pull Request reviewed by the other developer.
- Pull before starting work. After pulling new migrations run `php artisan migrate`.

## Troubleshooting

| Problem | Cause / fix |
|---|---|
| `No application encryption key has been specified` | Run `php artisan key:generate` |
| `Unauthenticated` with a valid-looking token | The token was revoked (logout) or is empty. Log in again |
| `403 This action is unauthorized` on a new FormRequest | `authorize()` must return `true` |
| Images return 404 | Run `php artisan storage:link` and check `APP_URL` |
| CORS error in the browser | Add the frontend origin to `CORS_ALLOWED_ORIGINS`, then `php artisan config:clear` |
| `429` while testing login | Wait one minute (5 attempts per minute) |

## Before deploying

- `APP_ENV=production`, `APP_DEBUG=false`
- New `APP_KEY` (`php artisan key:generate --show`), strong admin password, a dedicated database user
- Real `APP_URL` and `CORS_ALLOWED_ORIGINS` (HTTPS only)
- Do not seed the test user in production
- Add the scheduler cron entry
- Run the seeders **before** `php artisan config:cache` (the seeder reads `env()`)
