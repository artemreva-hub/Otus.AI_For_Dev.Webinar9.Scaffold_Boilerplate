# OpenAPI Generator CLI: Bookstore Example

An API-first bookstore scaffold demonstrating how to generate:

- a Node.js/Express server;
- a TypeScript Fetch client;
- interactive Swagger UI documentation.

## Prerequisites

- Node.js
- npm
- Java (used by OpenAPI Generator)

## Install and generate

```bash
npm install
npm run generate
```

The OpenAPI contract is in `openapi/bookstore.yaml`. Generated source code is
written to `generated/server` and `generated/client`.

## Run the server and Swagger UI

```bash
cd generated/server
npm start
```

Open <http://localhost:3000/api-docs/> to inspect and call the API.

## Build the generated client

```bash
cd generated/client
npm install
npm run build
```

The client uses `http://localhost:3000` by default.
