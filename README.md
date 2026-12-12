# HES QA Automation Interview Challenge

This application is designed to evaluate a candidate's ability to create a test automation framework from scratch and perform end-to-end testing across the UI, REST API, and database.

> **Important:** Use fictional data only. Do not enter real personally identifiable information (PII).

## Interview Expectations

Please arrive at the interview prepared with:

- A locally running application and PostgreSQL database.
- A working test automation framework.
- Automated test scenarios covering the acceptance criteria.
- A database client connected to PostgreSQL.
- A Postman collection containing relevant API requests.

Be prepared to demonstrate your framework and explain your technical decisions.

## Application Setup

Follow the deployment instructions provided by your recruiter.

Before creating automated tests, complete the following steps manually:

1. Register a new user and log in.
2. Create a household.
3. Add a household member with the relationship `SELF`.

## Automation Framework

Choose the programming language and automation framework you know best.

Create reusable, parameterized automated test scenarios covering the following acceptance criteria.

## Acceptance Criteria

1. **UI Testing** — Add a new person to an existing household through the user interface.

2. **API Testing** — Verify that the newly added person's information is returned correctly through the REST API.

3. **Database Testing** — Verify that the newly added person's information is stored correctly in the database.

4. **Bonus** — Automate updating and deleting existing person records.

## Application Resources

These addresses work on your computer after you start the application locally.

| Service | Local address |
| --- | --- |
| Web application | `http://localhost:3000` |
| Swagger API documentation | `http://localhost:5051` |
| pgAdmin | `http://localhost:5050` |
