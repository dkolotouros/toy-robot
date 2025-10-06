# Toy Robot Simulator

## Architecture Overview

### Backend (NestJS + TypeORM + SQLite)
The backend follows NestJS best practices with clear separation of concerns:
- **Controller Layer**: Handles HTTP routing and request/response transformation
- **Service Layer**: Contains core business logic for robot movement and validation
- **Repository Pattern**: TypeORM entities provide data persistence with SQLite
- **Validation**: Class-validator DTOs ensure type safety at API boundaries

The backend enforces all business rules (table boundaries, placement requirements) and maintains a single source of truth for the robot's state in the database.

### Frontend (React + TypeScript + Tailwind)
The frontend emphasizes modularity through atomic design principles:
- **Component Architecture**: Reusable, single-responsibility components (Button, GridCell, RobotGrid, ErrorMessage)
- **API Layer**: Centralized fetch calls in `api-calls/robotApi.ts` for separation from UI logic
- **Type Safety**: Shared TypeScript interfaces ensure type consistency across the application
- **State Management**: React hooks manage UI state while the backend remains the source of truth

The frontend delegates validation to the backend and displays clear error messages for invalid operations.

## Running the App

### Backend Setup

```bash
cd toy-robot-api
npm install
npm run start:dev
```

The API will be available at `http://localhost:3000`

#### API Endpoints
- `POST /robot/place` - Place robot at position (x, y, direction)
- `POST /robot/move` - Move robot one unit forward
- `POST /robot/left` - Rotate robot 90° left
- `POST /robot/right` - Rotate robot 90° right
- `GET /robot/report` - Get current robot position

### Frontend Setup

```bash
cd toy-robot-ui
npm install
npm run dev
```

The UI will be available at `http://localhost:5173`

## Testing

### Backend Tests

```bash
cd toy-robot-api

# Run all unit tests
npm run test
```

**Test Coverage**: 74.72% on backend, 100% coverage on `robot.service.ts` (core business logic)

### Frontend
The frontend does not currently include tests due to time constraints (see Stretch Goals below).

## Usage

1. Start the backend server (`npm run start:dev` in `toy-robot-api/`)
2. Start the frontend dev server (`npm run dev` in `toy-robot-ui/`)
3. Open `http://localhost:5173` in your browser
4. Click on any cell in the 5x5 grid to place the robot (faces NORTH by default)
5. Use the Move, Left, and Right buttons to control the robot
6. Click Report to display the current position
7. The robot persists across page reloads

## Constraints
- The robot cannot fall off the 5x5 table (0-4 coordinates)
- The robot ignores commands that would cause it to fall
- The robot must be placed before any movement commands work

## Technical Decisions & Stretch Goals

### Intended Improvements

**Zod for Shared Type Definitions**
Initially planned to use Zod schemas in a shared package to maintain a single source of truth for DTOs between frontend and backend. This would have:
- Eliminated duplicate type definitions
- Provided runtime validation on both ends
- Followed DRY principles more strictly

However, complex build errors related to module resolution and TypeScript configuration across the monorepo took too long to debug within the time constraint. Simplified to duplicated TypeScript types in each project.

**Stretch Goals**
- Frontend unit tests (not a stretch but time did not allow)
- Disabled button states for better UX (buttons disabled when robot doesn't exist)
- Keyboard arrow key controls for robot movement
- Animation for robot movements


## Technologies Used

### Backend
- NestJS (Node.js framework)
- TypeORM (ORM)
- SQLite (Database)
- class-validator (DTO validation)
- Jest (Testing)

### Frontend
- React 19
- TypeScript
- Vite (Build tool)
- Tailwind CSS v4
- Fetch API (HTTP client)

## License

MIT
