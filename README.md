# Node MySQL API (TypeScript)

A Node.js + Express + TypeScript REST API with MySQL (XAMPP compatible), JWT authentication, refresh tokens, account management, and Swagger docs.

## Features

- Account registration and email verification
- Login with JWT access token
- Refresh token rotation and revoke token flow
- Forgot password and reset password flow
- Role-based authorization (Admin / User)
- Swagger API documentation
- Sequelize ORM with MySQL

## Tech Stack

- Node.js
- Express
- TypeScript
- Sequelize
- MySQL / MariaDB
- Joi
- JWT
- Nodemailer

## Project Structure

```
node-mysql-api/
  accounts/
    account.model.ts
    account.service.ts
    accounts.controller.ts
    refresh-token.model.ts
  _helpers/
    db.ts
    role.ts
    send-email.ts
    swagger.ts
  _middleware/
    authorize.ts
    error-handler.ts
    validate-request.ts
  config.json
  server.ts
  swagger.yaml
```

## Prerequisites

- Node.js 18+
- XAMPP (MySQL running)

## 1. Install Dependencies

```bash
npm install
```

## 2. Configure Database and SMTP

Edit `config.json`:

```json
{
  "database": {
    "host": "localhost",
    "port": 3306,
    "user": "root",
    "password": "",
    "database": "node_mysql_api"
  },
  "secret": "SUPER_SECRET_KEY_REPLACE_ME_IN_PRODUCTION",
  "emailFrom": "info@node-mysql-api.com",
  "smtpOptions": {
    "host": "smtp.ethereal.email",
    "port": 587,
    "auth": {
      "user": "your_ethereal_user",
      "pass": "your_ethereal_pass"
    }
  }
}
```

Notes:

- For XAMPP default MySQL root user, password is usually empty.
- For email testing, create a free account at https://ethereal.email and paste credentials.

## 3. Start MySQL (XAMPP)

- Open XAMPP Control Panel
- Start MySQL module
- Ensure port matches config (default 3306)

## 4. Run the API

```bash
npm run start:dev
```

Expected log:

```text
Server listening on port 4000
```

## 5. Open API Docs

- Swagger UI: http://localhost:4000/api-docs

## Common Base URL

- API base: http://localhost:4000

## Quick Postman Flow

### Register

`POST /accounts/register`

```json
{
  "title": "Mr",
  "firstName": "Ronan",
  "lastName": "Test",
  "email": "ronan@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "acceptTerms": true
}
```

### Verify Email

`POST /accounts/verify-email`

```json
{
  "token": "TOKEN_FROM_EMAIL"
}
```

### Authenticate

`POST /accounts/authenticate`

```json
{
  "email": "ronan@example.com",
  "password": "password123"
}
```

Response includes `jwtToken` and `refreshToken`.

### Get All Accounts (Admin only)

`GET /accounts`

Authorization header:

```text
Bearer <jwtToken>
```

### Refresh JWT

`POST /accounts/refresh-token`

Uses refresh token cookie.

### Revoke Refresh Token

`POST /accounts/revoke-token`

```json
{
  "token": "REFRESH_TOKEN_VALUE"
}
```

Requires Bearer JWT.

## Useful Scripts

- `npm run start:dev` - Run with nodemon + ts-node
- `npm start` - Run with ts-node

## Troubleshooting

- `ENOENT package.json`: run commands inside project folder, not parent folder.
- `Access denied for user 'root'`: check database user/password in config.json.
- `Cannot GET /`: root route is not defined. Use `/api-docs` or `/accounts/...` routes.
- `Invalid login: 535 Authentication failed`: SMTP username/password is wrong.
- `Unauthorized`: ensure Bearer token is JWT from authenticate response, not refresh token.
