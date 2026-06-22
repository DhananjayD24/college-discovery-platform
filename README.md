# College Discovery Platform Backend

A backend API for discovering, filtering, viewing, and comparing engineering colleges. The project is built with Next.js API Routes, Prisma ORM, PostgreSQL, TypeScript, and Zod validation.

The backend stores college information, courses, placements, reviews, users, and saved colleges. It currently exposes APIs for listing colleges, viewing one college in detail, and comparing 2 to 3 colleges.

## Tech Stack

- **Next.js 16**: App Router and API route handlers.
- **TypeScript**: Static typing across the project.
- **Prisma ORM**: Database schema, migrations, and query layer.
- **PostgreSQL**: Main relational database.
- **Zod**: Request/query validation.
- **React 19**: Included by Next.js for the app layer.
- **Tailwind CSS 4**: Frontend styling dependency included in the project.
- **ESLint 9**: Code linting.
- **tsx**: Runs the Prisma seed script.

## Project Structure

```text
college-discovery-platform/
|-- prisma/
|   |-- migrations/              # Database migration files
|   |-- schema.prisma            # Prisma database schema
|   `-- seed.ts                  # Seed script for sample college data
|-- src/
|   |-- app/
|   |   `-- api/
|   |       |-- colleges/
|   |       |   |-- route.ts     # GET /api/colleges
|   |       |   `-- [id]/
|   |       |       `-- route.ts # GET /api/colleges/:id
|   |       `-- compare/
|   |           `-- route.ts     # GET /api/compare
|   |-- lib/
|   |   `-- prisma.ts            # Shared Prisma client instance
|   `-- validations/
|       |-- college.validation.ts
|       `-- compare.validation.ts
|-- package.json
|-- prisma.config.ts
`-- README.md
```

## Database Models

### College

Stores the main college profile.

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | UUID primary key |
| `name` | `String` | Unique college name |
| `location` | `String` | City or location |
| `fees` | `Int` | Annual or course fee value |
| `rating` | `Float` | College rating |
| `overview` | `String` | Short description |
| `createdAt` | `DateTime` | Creation timestamp |

Indexes are added on `location`, `rating`, and `fees` for faster filtering and sorting.

### Course

Stores courses offered by a college.

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | UUID primary key |
| `name` | `String` | Course name |
| `duration` | `String` | Course duration |
| `collegeId` | `String` | Linked college ID |

### Placement

Stores placement statistics for a college.

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | UUID primary key |
| `avgPackage` | `Float` | Average package |
| `highestPackage` | `Float` | Highest package |
| `collegeId` | `String` | Unique linked college ID |

### Review

Stores college reviews.

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | UUID primary key |
| `rating` | `Int` | Review rating |
| `comment` | `String` | Review text |
| `collegeId` | `String` | Linked college ID |

### User

Stores user account data.

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | UUID primary key |
| `name` | `String` | User name |
| `email` | `String` | Unique user email |
| `password` | `String` | User password |

### SavedCollege

Join table for colleges saved by users.

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | UUID primary key |
| `userId` | `String` | Linked user ID |
| `collegeId` | `String` | Linked college ID |

The combination of `userId` and `collegeId` is unique, so the same user cannot save the same college twice.

## Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

Example for a local PostgreSQL database:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/college_discovery"
```

The `.env` file is ignored by Git.

## Installation

Install dependencies:

```bash
npm install
```

Generate the Prisma client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

Seed the database with sample college data:

```bash
npm run seed
```

Start the development server:

```bash
npm run dev
```

The API will run at:

```text
http://localhost:3000
```

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server after build |
| `npm run lint` | Runs ESLint |
| `npm run seed` | Runs `prisma/seed.ts` and inserts sample data |

## API Documentation

Base URL in local development:

```text
http://localhost:3000
```

All current API responses use JSON.

## 1. List Colleges

Returns a paginated list of colleges. Results are sorted by rating in descending order.

```http
GET /api/colleges
```

### Query Parameters

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `page` | `number` | `1` | Page number |
| `limit` | `number` | `10` | Number of colleges per page |
| `search` | `string` | `""` | Searches college `name` or `location` |
| `location` | `string` | `""` | Filters colleges by location |
| `minFees` | `number` | `0` | Minimum fees |
| `maxFees` | `number` | `100000000` | Maximum fees |
| `minRating` | `number` | `0` | Minimum rating |

### Example Request

```bash
curl "http://localhost:3000/api/colleges?page=1&limit=5&search=iit&minRating=4"
```

### Example Response

```json
{
  "success": true,
  "data": [
    {
      "id": "college-id",
      "name": "IIT Bombay",
      "location": "Mumbai",
      "fees": 120000,
      "rating": 4.8
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 5,
    "total": 1,
    "totalPages": 1
  }
}
```

### Response Fields

| Field | Description |
| --- | --- |
| `success` | Indicates whether the request succeeded |
| `data` | List of colleges |
| `pagination.page` | Current page |
| `pagination.limit` | Items per page |
| `pagination.total` | Total matching colleges |
| `pagination.totalPages` | Total pages available |

## 2. Get College Details

Returns complete details for a single college, including courses, placement data, and reviews.

```http
GET /api/colleges/:id
```

### Path Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | College UUID |

### Example Request

```bash
curl "http://localhost:3000/api/colleges/college-id"
```

### Success Response

```json
{
  "success": true,
  "data": {
    "id": "college-id",
    "name": "IIT Bombay",
    "location": "Mumbai",
    "fees": 120000,
    "rating": 4.8,
    "overview": "IIT Bombay is a reputed engineering institute offering quality education and placement opportunities.",
    "createdAt": "2026-06-22T19:32:41.000Z",
    "courses": [
      {
        "id": "course-id",
        "name": "Computer Science Engineering",
        "duration": "4 Years",
        "collegeId": "college-id"
      }
    ],
    "placements": {
      "id": "placement-id",
      "avgPackage": 18.5,
      "highestPackage": 70,
      "collegeId": "college-id"
    },
    "reviews": [
      {
        "id": "review-id",
        "rating": 5,
        "comment": "Excellent placement opportunities.",
        "collegeId": "college-id"
      }
    ]
  }
}
```

### Not Found Response

Status code: `404`

```json
{
  "success": false,
  "message": "College not found"
}
```

## 3. Compare Colleges

Compares 2 to 3 colleges by ID and returns placement, fees, rating, and simple insights.

```http
GET /api/compare
```

### Query Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `ids` | `string` | Yes | Comma-separated college IDs. Must contain 2 or 3 IDs. |

### Example Request

```bash
curl "http://localhost:3000/api/compare?ids=college-id-1,college-id-2,college-id-3"
```

### Success Response

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "college-id-1",
      "name": "IIT Bombay",
      "location": "Mumbai",
      "fees": 120000,
      "rating": 4.8,
      "placements": {
        "avgPackage": 18.5,
        "highestPackage": 70
      }
    }
  ],
  "insights": {
    "highestRated": {
      "id": "college-id-1",
      "name": "IIT Bombay"
    },
    "lowestFees": {
      "id": "college-id-2",
      "name": "NIT Trichy"
    },
    "bestPlacement": {
      "id": "college-id-1",
      "name": "IIT Bombay"
    }
  }
}
```

### Validation Error Response

Status code: `400`

```json
{
  "success": false,
  "errors": {
    "formErrors": [],
    "fieldErrors": {
      "ids": [
        "You must compare between 2 or 3 colleges"
      ]
    }
  }
}
```

### Internal Server Error Response

Status code: `500`

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

## Validation

Validation schemas are kept in `src/validations`.

### `compareCollegesSchema`

Used by `GET /api/compare`.

- Accepts `ids` as a comma-separated string.
- Converts the string into an array.
- Requires at least 2 college IDs.
- Allows a maximum of 3 college IDs.

### `collegeListQuerySchema`

Defines validation rules for college listing query parameters.

- `page`: positive integer, default `1`
- `limit`: positive integer, maximum `50`, default `10`
- `search`: string, default empty
- `location`: string, default empty
- `minFees`: non-negative number, default `0`
- `maxFees`: non-negative number, default `100000000`
- `minRating`: number from `0` to `5`, default `0`

## Seed Data

The seed script creates sample engineering colleges such as:

- IIT Bombay
- IIT Delhi
- IIT Madras
- IIT Kanpur
- IIT Kharagpur
- NIT Trichy
- NIT Warangal
- IIIT Hyderabad
- COEP Pune
- BITS Pilani
- VIT Vellore
- SRM Institute of Science and Technology

For every college, the script creates:

- 5 courses
- 1 placement record
- 5 reviews

Before inserting new seed data, the script deletes existing saved colleges, reviews, placements, courses, and colleges.

## Prisma Workflow

After changing `prisma/schema.prisma`, create a new migration:

```bash
npx prisma migrate dev --name migration_name
```

Regenerate Prisma Client:

```bash
npx prisma generate
```

Open Prisma Studio:

```bash
npx prisma studio
```

## Error Handling

- `GET /api/colleges/:id` returns `404` when the college does not exist.
- `GET /api/compare` returns `400` when `ids` is missing or does not contain 2 to 3 college IDs.
- `GET /api/compare` returns `500` for unexpected server errors.

## Current Features

- Paginated college listing.
- Search by college name or location.
- Filter by location.
- Filter by fees range.
- Filter by minimum rating.
- College detail API with courses, placements, and reviews.
- College comparison API for 2 to 3 colleges.
- Comparison insights for highest rated, lowest fees, and best average placement.
- PostgreSQL schema with relations and indexes.
- Seed script for development data.

## Future Improvements

- Add authentication APIs for users.
- Add APIs to save and unsave colleges.
- Add create, update, and delete APIs for colleges.
- Apply `collegeListQuerySchema` directly inside the college listing route.
- Add automated API tests.
- Add response DTOs/types for stronger API contracts.
- Add rate limiting for public APIs.
