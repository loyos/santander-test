# Santander Test

Full-stack application for managing candidate data with Excel file uploads.

## Tech Stack

- Backend: NestJS, MongoDB, TypeScript
- Frontend: Angular 16, Angular Material
- Database: MongoDB
- Deployment: Docker

## Quick Start

### Docker

```bash
docker-compose up
```

Then open http://localhost:4200

### Local Development

```bash
# Start MongoDB
docker run -d -p 27017:27017 --name santander-mongo mongo:7.0

# Backend
cd backend
npm install
npm run start:dev

# Frontend (in another terminal)
cd frontend
npm install
npm start
```

## Excel File Format

Upload an Excel file with **exactly one row** containing 3 columns:

| Seniority | Years | Availability |
| --------- | ----- | ------------ |
| junior    | 2     | true         |

**Important:** The file must contain exactly one data row. Files with multiple rows will be rejected.

See `sample-candidates.xlsx` for an example.

## API Endpoints

- `POST /api/candidates` - Upload candidate (one per request)
- `GET /api/candidates` - Get all candidates
- `DELETE /api/candidates/:id` - Delete a candidate

API docs available at http://localhost:3000/api/docs

## Running Tests

```bash
# Backend
cd backend && npm test

# Frontend
cd frontend && npm test
```

## Environment Setup

Create `backend/.env`:

```
MONGODB_URI=mongodb://localhost:27017/santander
PORT=3000
```
