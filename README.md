# Census App for the HES QA interview

Practice UI, REST API and PostgreSQL testing against the same household data. Use fictional people and addresses only. This local sandbox uses public development credentials and has no production deployment configuration.

## Overview

You are expected to arrive at the interview with:

- A locally running Census app and PostgreSQL database
- An automation framework with test scenarios
- A database client connected to PostgreSQL (pgAdmin or DBeaver)
- [Postman](https://www.postman.com/) with API requests to the Census app

## Start locally

Install Docker with Compose v2 and start the Docker engine. Clone the HES interview repository and check out the branch you want to test. Run these commands from the repository root.

```sh
docker compose up --build -d
docker compose ps
```

The first build downloads dependencies. The app builds from this checkout and waits for PostgreSQL. On every start it runs `prisma db push --skip-generate` to synchronize the schema, without applying migration files. Use a disposable database. Check `docker compose logs app postgres` if startup fails. If a port is occupied, stop the conflicting local service before retrying.

| Service | Local address | Use |
| --- | --- | --- |
| App | http://localhost:3000 | Register and log in |
| Health | http://localhost:3000/api/health | Expect HTTP 200 and `{"status":"ok"}` for application liveness |
| Swagger UI | http://localhost:5051 | Try requests from [openapi.yaml](openapi.yaml) |
| pgAdmin | http://localhost:5050 | Sign in with `admin@admin.com` and password `admin` |
| PostgreSQL | localhost port 5432 | Connect from a desktop SQL client |

For PostgreSQL use database `census_app`, username `postgres` and password `postgres`. In pgAdmin register a server with hostname `postgres` because pgAdmin runs inside Compose. Services bind to the local loopback interface. Set AUTH_SECRET in your shell to override the development default.

## Practice across three layers

1. Register a unique address such as fake-user-001@example.com. Create a fictional household and a record with relationship SELF.
2. In Swagger UI, send the same email and password to `POST /api/auth/token`. Copy the returned `accessToken` into **Authorize**. Check your identity with `GET /api/auth/whoami`.
3. Retrieve records using `GET /api/record/relative/user?email=fake-user-001@example.com`. Compare the result with the UI and database using the [Prisma schema](prisma/schema.prisma).
4. Edit a record and verify persistence after reloading. Repeat with a second account to test data isolation. Use distinct users for parallel tests.

## Stop or reset

Run `docker compose down` to stop services and keep data. **Running `docker compose down -v` permanently deletes this Compose project's PostgreSQL and pgAdmin volumes.** Use it only for a full practice reset. Start again with the command above and register new users.

## UI Test Preconditions

Before you start creating automated tests, perform these manual steps to set up test data:

1. Open http://localhost:3000 in your browser
2. Register a new user and log in (use `FAKE` in your email, e.g., `fake-user@example.com`)
3. Add a household (do not use real addresses)
4. Add a record with relationship = `SELF` (do not use any PII; use `FAKE` in names)

## Framework Setup

Choose the language and framework you know best. The following stacks are examples.

### For Java

- IntelliJ IDE
- Java
- Maven
- Cucumber (BDD) or JUnit / TestNG (TDD)
- Selenium
- RestAssured (API testing)
- JDBC (database testing)
- Cucumber HTML Reporting (optional)
- Screenshot library (optional)

### For Other Languages (Playwright, Cypress, etc.)

Ensure your framework can test all 3 layers: UI, API, and Database.

## Create Automated Tests

Create reusable, parameterized test scenarios using your chosen framework to test the requirements below. Use `configuration.properties` or `.env` files for environment variables.

### Acceptance Criteria

1. **User should be able to add a new person record to a household on the UI**
   - Create your own Cucumber steps (BDD) or test scripts (TDD) to achieve this goal
   - Optional: Save the added personal demographic info to storage as a POJO object or other data format

2. **Added person's record should be returned in an API call**
   - Validate that the API returns the correct data for the added person
   - Verify all submitted values match the data returned by the API
   - See [API Documentation](#api-documentation) below

3. **Added person's record should be found in the database**
   - Use your database client (pgAdmin or DBeaver) to review the database schema and table relationships
   - Use JDBC to validate that the new record was saved with correct data
   - Optional: Use [jackson-databind](https://github.com/FasterXML/jackson-databind) to create and compare POJO objects

4. **Bonus: Update and delete records on the UI**
   - Optional: Create automation scenarios for updating and deleting records

## API Documentation

Open [Swagger UI](http://localhost:5051) for the local [API specification](openapi.yaml). In Postman, send the email and password of your fictional user as JSON to `POST /api/auth/token`. Use the returned `accessToken` as a bearer token for subsequent requests.

- Check the signed-in user with `GET /api/auth/whoami`.
- Look up records with `GET /api/record/user/email/fake-user@example.com` or `GET /api/record/user?id=1`. Substitute your test user's email or ID.
- Include relationships with `GET /api/record/relative/user?id=1`. Both query routes accept an ID or an email and check the ID first.

## Local checks

With Node.js 22 and npm, run `npm ci`, `npx prisma generate`, `npm run lint`, `npm run typecheck` and `npm run build`. The [Dockerfile](Dockerfile) generates the Prisma client during the build.

## License

Licensed under the [MIT license](LICENSE.md).
