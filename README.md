# BikePartsHub — Motorcycle Parts Sales & Service Platform

A full-stack web application that brings motorcycle spare-parts sales and service appointment booking into one platform. Customers can discover compatible parts, shop online and schedule services; business administrators can manage products, customers, orders and appointments from a single interface.

**Team project · Angular 17 · Spring Boot 3 · MySQL · PayPal · AWS S3**

[Watch the project demo](https://www.youtube.com/watch?v=PWVdUJgildE) · [Read the portfolio case study](https://amiruhoradagoda.github.io/portfolio/projects/spare-part-sales-service-platform/) · [Local setup guide](docs/LOCAL_DEVELOPMENT.md)

![BikePartsHub application screenshot](https://raw.githubusercontent.com/AmiruHoradagoda/portfolio/main/public/projects/bike-parts-hub/card-image.png)

## Problem & solution

Motorcycle spare-parts businesses need to manage product compatibility, order fulfilment and workshop appointments. BikePartsHub combines these workflows instead of requiring separate tools for online sales and service scheduling.

| Business need | Implemented solution |
| --- | --- |
| Find compatible spare parts | Multi-attribute product filtering and pagination |
| Manage purchases | Cart, checkout, PayPal sandbox / Cash on Delivery and order history |
| Book motorcycle services | Service selection, backend-calculated availability and appointment history |
| Manage business operations | Admin interfaces for products, customers, orders, appointments and services |
| Reward repeat customers | Loyal-customer role and product discounts |

## Architecture

```mermaid
flowchart LR
    C[Customer] --> UI[Angular storefront and admin UI]
    A[Administrator] --> UI
    UI -->|REST / JWT| API[Spring Boot API]
    API --> S[Service layer]
    S --> DB[(MySQL)]
    S --> PP[PayPal]
    S --> S3[AWS S3]
```

The backend separates REST controllers, DTOs, business logic and persistence. The Angular frontend provides dedicated customer and administrator interfaces. See the [portfolio case study](https://amiruhoradagoda.github.io/portfolio/projects/spare-part-sales-service-platform/) for detailed architecture and the data model.

## Engineering highlights

- **Composable product filtering:** [ProductSpecification](bikePartsHub_backend/src/main/java/com/bphTeam/bikePartsHub/dto/pagenated/ProductSpecification.java) combines JPA specifications for catalog and bike-compatibility attributes, avoiding a separate query method for each filter combination.
- **Transactional checkout:** [CheckoutFacadeImpl](bikePartsHub_backend/src/main/java/com/bphTeam/bikePartsHub/service/checkout/CheckoutFacadeImpl.java) coordinates shipping, order items and payment records inside a local database transaction.
- **Extensible payments:** [PaymentStrategyFactory](bikePartsHub_backend/src/main/java/com/bphTeam/bikePartsHub/service/payment/strategy/PaymentStrategyFactory.java) selects PayPal or Cash on Delivery strategies without embedding payment-specific logic in checkout.
- **Backend-driven scheduling:** [AppointmentServiceImpl](bikePartsHub_backend/src/main/java/com/bphTeam/bikePartsHub/service/appointment/AppointmentServiceImpl.java) evaluates service duration, business hours, existing bookings and configured capacity when generating available slots.
- **Integration boundaries:** Application interfaces isolate PayPal SDK operations and [S3 image storage](bikePartsHub_backend/src/main/java/com/bphTeam/bikePartsHub/service/storage/S3FileStorageAdapter.java) from business logic.
- **Authentication:** Spring Security, BCrypt password hashing, JWT access/refresh tokens and method-level authorization support customer, loyal-customer and administrator workflows. See the production-readiness notes below for remaining security work.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | Angular 17, TypeScript, RxJS, Tailwind CSS, PrimeNG |
| Backend | Java 17, Spring Boot 3.3, Spring Security, REST APIs, Maven |
| Database | MySQL, Spring Data JPA, Hibernate |
| Integrations | PayPal REST SDK (sandbox), AWS S3 |
| Documentation & tests | OpenAPI / Swagger, JUnit, Spring Boot Test, Jasmine, Karma |

## Run locally

1. Clone the repository and install JDK 17, a compatible Node.js/npm version and MySQL.
2. Configure the backend using the [local development guide](docs/LOCAL_DEVELOPMENT.md) and [configuration example](bikePartsHub_backend/src/main/resources/application-example.yml).
3. Start the Spring Boot API on port 8080 with the Maven Wrapper.
4. In `bikePartsHub_frontend`, install dependencies and run `npm start`. Open http://localhost:4200.

The guide covers environment variables, a disposable development database, PayPal sandbox and S3 configuration. [Swagger UI](http://localhost:8080/swagger-ui/index.html) is available when the backend is running.

## Testing & build

| Component | Test | Build |
| --- | --- | --- |
| Backend | `.\mvnw.cmd test` | `.\mvnw.cmd package` |
| Frontend | `npm test -- --watch=false --browsers=ChromeHeadless` | `npm run build` |

Run commands from their corresponding application directories; see the [guide](docs/LOCAL_DEVELOPMENT.md) for prerequisites and Linux/macOS equivalents. No benchmark, coverage or passing-test metrics are claimed here.

## Production readiness

Core application workflows are implemented for local/demo use. This repository should not be treated as a production-hardened deployment.

- Tighten default HTTP authorization and verify protected endpoints and resource ownership.
- Restrict fixed demo-user initialization to development only, and exclude local credential-bearing configuration from Git.
- Validate checkout and appointment behavior under concurrent requests; add versioned database migrations before a production rollout.

## Project documentation

- [Detailed setup, API reference, testing and deployment](docs/LOCAL_DEVELOPMENT.md)
- [Portfolio case study: requirements, architecture, data model and design patterns](https://amiruhoradagoda.github.io/portfolio/projects/spare-part-sales-service-platform/)
- [Recorded application demo](https://www.youtube.com/watch?v=PWVdUJgildE)
