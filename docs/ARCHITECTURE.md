Anti-Fraud Supply Chain - Complete Full-Stack Setup Guide
🎯 Architecture Overview
┌─────────────────┐ HTTP/REST ┌──────────────────┐ Prisma ORM ┌─────────────────┐
│ Frontend │◄────────────────►│ Backend API │◄─────────────────►│ PostgreSQL │
│ (React TS) │ API Calls │ (Express TS) │ SQL Queries │ (Supabase) │
│ │ │ │ │ │
│ Port: 5173 │ │ Port: 3001 │ │ Port: 5432 │
└─────────────────┘ └──────────────────┘ └─────────────────┘
│ │ │
│ │ │
│ Web3 Direct │ Web3 Provider │
│ │ │
▼ ▼ ▼
┌─────────────────┐ ┌──────────────────┐ ┌─────────────────┐
│ Blockchain │ │ IPFS │ │ File System │
│ (Polygon) │ │ (Pinata) │ │ (Uploads) │
│ │ │ │ │ │
│ Smart Contracts │ │ Document Storage │ │ Temp Files │
└─────────────────┘ └──────────────────┘ └─────────────────┘

📁 Complete Folder Structure
anti-fraud-supply-chain/
├── README.md
├── .gitignore
├── package.json # Root package.json for scripts
├── docker-compose.yml # Local development setup
├── .env.example # Environment template
│
├── packages/
│ ├── blockchain/ # Smart contracts
│ │ ├── contracts/
│ │ │ ├── SupplyChain.sol
│ │ │ └── MaterialBatch.sol
│ │ ├── scripts/
│ │ │ ├── deploy.ts
│ │ │ └── verify.ts
│ │ ├── test/
│ │ │ └── SupplyChain.test.ts
│ │ ├── typechain-types/ # Generated types
│ │ ├── hardhat.config.ts
│ │ ├── tsconfig.json
│ │ ├── package.json
│ │ └── .env
│ │
│ ├── backend/ # Express.js API
│ │ ├── src/
│ │ │ ├── controllers/ # Request handlers
│ │ │ │ ├── authController.ts
│ │ │ │ ├── batchController.ts
│ │ │ │ ├── supplierController.ts
│ │ │ │ └── fileController.ts
│ │ │ ├── services/ # Business logic
│ │ │ │ ├── AuthService.ts
│ │ │ │ ├── BatchService.ts
│ │ │ │ ├── BlockchainService.ts
│ │ │ │ ├── FileService.ts
│ │ │ │ └── DatabaseService.ts
│ │ │ ├── middleware/
│ │ │ │ ├── auth.ts
│ │ │ │ ├── validation.ts
│ │ │ │ ├── errorHandler.ts
│ │ │ │ └── rateLimit.ts
│ │ │ ├── routes/
│ │ │ │ ├── auth.ts
│ │ │ │ ├── batches.ts
│ │ │ │ ├── suppliers.ts
│ │ │ │ ├── deliveries.ts
│ │ │ │ └── files.ts
│ │ │ ├── types/
│ │ │ │ ├── api.ts
│ │ │ │ ├── database.ts
│ │ │ │ └── blockchain.ts
│ │ │ ├── utils/
│ │ │ │ ├── logger.ts
│ │ │ │ ├── validation.ts
│ │ │ │ └── helpers.ts
│ │ │ ├── config/
│ │ │ │ ├── database.ts
│ │ │ │ ├── blockchain.ts
│ │ │ │ └── environment.ts
│ │ │ └── server.ts
│ │ ├── prisma/
│ │ │ ├── schema.prisma # Database schema
│ │ │ ├── migrations/ # Auto-generated
│ │ │ └── seed.ts # Sample data
│ │ ├── uploads/ # Temporary file storage
│ │ ├── tests/
│ │ │ ├── integration/
│ │ │ └── unit/
│ │ ├── dist/ # Compiled JavaScript
│ │ ├── tsconfig.json
│ │ ├── package.json
│ │ └── .env
│ │
│ └── frontend/ # React TypeScript app
│ ├── public/
│ │ ├── index.html
│ │ ├── manifest.json # PWA manifest
│ │ └── sw.js # Service worker
│ ├── src/
│ │ ├── components/
│ │ │ ├── auth/
│ │ │ │ ├── LoginForm.tsx
│ │ │ │ ├── WalletConnect.tsx
│ │ │ │ └── ProtectedRoute.tsx
│ │ │ ├── batch/
│ │ │ │ ├── BatchRegistration.tsx
│ │ │ │ ├── BatchLookup.tsx
│ │ │ │ ├── BatchDetails.tsx
│ │ │ │ └── QRGenerator.tsx
│ │ │ ├── scanner/
│ │ │ │ ├── QRScanner.tsx
│ │ │ │ └── CameraHandler.tsx
│ │ │ ├── dashboard/
│ │ │ │ ├── SupplierDashboard.tsx
│ │ │ │ ├── InspectorDashboard.tsx
│ │ │ │ └── Analytics.tsx
│ │ │ └── common/
│ │ │ ├── Layout.tsx
│ │ │ ├── Header.tsx
│ │ │ ├── LoadingSpinner.tsx
│ │ │ └── ErrorBoundary.tsx
│ │ ├── hooks/
│ │ │ ├── useAuth.ts
│ │ │ ├── useApi.ts
│ │ │ ├── useContract.ts
│ │ │ └── useBatches.ts
│ │ ├── services/
│ │ │ ├── api.ts # Axios API client
│ │ │ ├── blockchain.ts # Web3 integration
│ │ │ └── storage.ts # Local storage
│ │ ├── store/
│ │ │ ├── authStore.ts # Zustand store
│ │ │ ├── batchStore.ts
│ │ │ └── index.ts
│ │ ├── types/
│ │ │ ├── api.ts
│ │ │ ├── auth.ts
│ │ │ └── batch.ts
│ │ ├── utils/
│ │ │ ├── constants.ts
│ │ │ ├── helpers.ts
│ │ │ └── validation.ts
│ │ ├── pages/
│ │ │ ├── Home.tsx
│ │ │ ├── Login.tsx
│ │ │ ├── Dashboard.tsx
│ │ │ ├── BatchRegister.tsx
│ │ │ ├── BatchVerify.tsx
│ │ │ └── NotFound.tsx
│ │ ├── App.tsx
│ │ ├── main.tsx
│ │ └── index.css
│ ├── package.json
│ ├── tsconfig.json
│ ├── vite.config.ts
│ ├── tailwind.config.js
│ └── .env.local
│
├── docs/
│ ├── API.md
│ ├── DEPLOYMENT.md
│ ├── ARCHITECTURE.md
│ └── USER_GUIDE.md
│
└── scripts/
├── setup.sh
├── dev.sh
├── build.sh
└── deploy.sh

🚀 Step-by-Step Installation
Step 1: Initialize Project Structure
bash# Create main project
mkdir anti-fraud-supply-chain
cd anti-fraud-supply-chain

# Initialize root package.json

npm init -y

# Create folder structure

mkdir -p packages/{blockchain,backend,frontend}
mkdir -p docs scripts

# Initialize git

git init
Step 2: Setup Smart Contracts (Blockchain)
bashcd packages/blockchain

# Initialize package.json

npm init -y

# Install Hardhat and dependencies

npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox typescript ts-node
npm install --save-dev @openzeppelin/contracts
npm install dotenv ethers

# Initialize Hardhat with TypeScript

npx hardhat init

# Choose: "Create a TypeScript project"

# Install additional dependencies

npm install --save-dev @typechain/hardhat @typechain/ethers-v6

cd ../..
Step 3: Setup Backend API
bashcd packages/backend

# Initialize package.json

npm init -y

# Install production dependencies

npm install express cors helmet morgan compression
npm install jsonwebtoken bcryptjs
npm install prisma @prisma/client
npm install zod express-validator
npm install multer express-rate-limit
npm install ethers axios
npm install winston dotenv
npm install ws @types/ws

# Install development dependencies

npm install --save-dev typescript @types/node @types/express
npm install --save-dev @types/cors @types/helmet @types/morgan
npm install --save-dev @types/jsonwebtoken @types/bcryptjs
npm install --save-dev @types/multer
npm install --save-dev ts-node nodemon jest supertest
npm install --save-dev @types/jest @types/supertest

# Initialize TypeScript

npx tsc --init

# Initialize Prisma

npx prisma init --datasource-provider postgresql

cd ../..
Step 4: Setup Frontend
bashcd packages/frontend

# Create React TypeScript app with Vite

npm create vite@latest . -- --template react-ts

# Install additional dependencies

npm install @tanstack/react-query
npm install zustand
npm install react-router-dom @types/react-router-dom
npm install axios
npm install ethers viem wagmi @rainbow-me/rainbowkit
npm install react-qr-code react-qr-reader
npm install react-hook-form @hookform/resolvers
npm install zod
npm install lucide-react
npm install tailwindcss postcss autoprefixer
npm install @headlessui/react

# Initialize Tailwind CSS

npx tailwindcss init -p

cd ../..
Step 5: Setup Root Package.json Scripts
json{
"name": "anti-fraud-supply-chain",
"private": true,
"workspaces": [
"packages/*"
],
"scripts": {
"dev": "concurrently \"npm run blockchain:node\" \"npm run backend:dev\" \"npm run frontend:dev\"",
"build": "npm run blockchain:compile && npm run backend:build && npm run frontend:build",
"test": "npm run blockchain:test && npm run backend:test && npm run frontend:test",

    "blockchain:node": "cd packages/blockchain && npx hardhat node",
    "blockchain:compile": "cd packages/blockchain && npx hardhat compile",
    "blockchain:deploy": "cd packages/blockchain && npx hardhat run scripts/deploy.ts --network mumbai",
    "blockchain:test": "cd packages/blockchain && npx hardhat test",

    "backend:dev": "cd packages/backend && npm run dev",
    "backend:build": "cd packages/backend && npm run build",
    "backend:test": "cd packages/backend && npm run test",
    "backend:migrate": "cd packages/backend && npx prisma migrate dev",

    "frontend:dev": "cd packages/frontend && npm run dev",
    "frontend:build": "cd packages/frontend && npm run build",
    "frontend:test": "cd packages/frontend && npm run test"

},
"devDependencies": {
"concurrently": "^8.2.0"
}
}
