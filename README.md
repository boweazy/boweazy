# SmartFlowSystems Backend

Backend API for SmartFlowSystems built with Node.js, Express, and TypeScript.

## Features

- **TypeScript** - Type-safe code with full TypeScript support
- **Express** - Fast, unopinionated web framework
- **Testing** - Comprehensive testing with Jest and Supertest
- **Linting** - Code quality with ESLint and Prettier
- **Security** - Security best practices with Helmet
- **CORS** - Configurable Cross-Origin Resource Sharing
- **CI/CD** - Automated testing and deployment with GitHub Actions

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd boweazy
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
NODE_ENV=development
PORT=3000
CORS_ORIGIN=*
```

### 4. Start development server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## Available Scripts

### Development
- `npm run dev` - Start development server with hot reload

### Building
- `npm run build` - Build production bundle
- `npm start` - Start production server

### Testing
- `npm test` - Run tests with coverage
- `npm run test:watch` - Run tests in watch mode

### Code Quality
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

### Run All Checks
- `npm run checks` - Run all checks (lint, type-check, format, test)

## Project Structure

```
boweazy/
├── src/
│   ├── config/           # Configuration files
│   │   └── config.ts
│   ├── controllers/      # Request handlers
│   │   ├── healthController.ts
│   │   └── healthController.test.ts
│   ├── middleware/       # Custom middleware
│   │   ├── errorHandler.ts
│   │   └── notFoundHandler.ts
│   ├── routes/           # Route definitions
│   │   ├── index.ts
│   │   └── healthRoutes.ts
│   ├── app.ts            # Express app configuration
│   ├── app.test.ts       # App integration tests
│   └── index.ts          # Entry point
├── .github/
│   └── workflows/
│       └── ci.yml        # CI/CD pipeline
├── dist/                 # Build output (generated)
├── coverage/             # Test coverage reports (generated)
├── .env                  # Environment variables (not in git)
├── .env.example          # Environment variables template
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
├── .gitignore            # Git ignore rules
├── jest.config.js        # Jest configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project dependencies
```

## API Endpoints

### Health Check

#### GET /api/health
Check if the service is running.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "smartflowsystems-backend"
}
```

#### GET /api/health/readiness
Check if the service is ready to accept traffic.

**Response:**
```json
{
  "status": "ready",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "checks": {
    "database": "ok"
  }
}
```

## Testing

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm run test:watch
```

### Coverage thresholds
- Branches: 70%
- Functions: 70%
- Lines: 70%
- Statements: 70%

## Code Quality

### Linting
The project uses ESLint with TypeScript support. Run:
```bash
npm run lint
```

### Formatting
The project uses Prettier for consistent code formatting. Run:
```bash
npm run format
```

### Type Checking
TypeScript is configured with strict mode. Run:
```bash
npm run type-check
```

## CI/CD

The project uses GitHub Actions for continuous integration. On every push and pull request, the following checks run automatically:

1. **Linting** - ESLint and Prettier checks
2. **Type Checking** - TypeScript compilation
3. **Testing** - Unit and integration tests with coverage
4. **Building** - Production build verification
5. **Security** - npm audit for vulnerabilities

All checks must pass before merging.

## Security

- **Helmet** - Sets secure HTTP headers
- **CORS** - Configurable cross-origin resource sharing
- **npm audit** - Regular dependency vulnerability scanning
- **Environment variables** - Sensitive data stored in .env (not committed)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment (development/production/test) | development |
| PORT | Server port | 3000 |
| CORS_ORIGIN | Allowed CORS origins | * |

## Contributing

1. Create a feature branch
2. Make your changes
3. Run all checks: `npm run checks`
4. Commit your changes
5. Push and create a pull request

## License

ISC
