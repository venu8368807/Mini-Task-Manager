# Mini Task Manager (MERN)

End-to-end MERN mini Task Manager with auth, role-based permissions, tasks CRUD with filters/pagination, activity log, and stats.

## Stack
- Backend: Node.js, Express, MongoDB, Mongoose, express-validator, JWT, bcrypt
- Frontend: React + Vite (TypeScript), React Router, Axios
- Tests: Jest + Supertest (+ mongodb-memory-server)
- Linting: ESLint + Prettier

## Getting Started

### Prerequisites
- Node 18+
- npm

### Backend
`ash
cd server
cp .env.example .env
npm install
npm run dev
`
Default server runs at http://localhost:4000.

### Frontend
`ash
cd client
cp .env.example .env
npm install
npm run dev
`
Default client runs at http://localhost:5173.

### API Endpoints
- Auth: POST /auth/register, POST /auth/login, POST /auth/logout`n- Users (admin): GET /users, PATCH /users/:id/role`n- Tasks: GET /tasks, POST /tasks, GET /tasks/:id, PATCH /tasks/:id, DELETE /tasks/:id`n- Stats: GET /stats/overview`n
### Demo Credentials (suggested)
- Admin: admin@example.com / password
- Member: member@example.com / password

Use POST /auth/register to create these, then promote via PATCH /users/:id/role.

## Scripts
- Server
  - 
pm run dev — start with nodemon
  - 
pm test — run Jest tests
  - 
pm start — production start
- Client
  - 
pm run dev — Vite dev server

## Architecture
- server/src`n  - models — User, Task (+ embedded ctivity)
  - controllers — uth, user, 	ask, stats`n  - outes — route files mounted in pp.js`n  - middlewares — uth, error`n- client/src`n  - pages — Login, Register, Tasks, TaskDetails, AdminUsers`n  - pi.ts — Axios instance with token storage

## Trade-offs
- Kept UI minimal for speed; focused on correctness and API quality.
- Used embedded ctivity array for simplicity over a separate collection.
- Basic JWT bearer token in localStorage; http-only cookies could be added for stronger security.
- Tests use in-memory Mongo for reliability and ease of setup.

## Docker (optional)
A simple docker-compose.yml can be added to run Mongo and server together.

## License
MIT
