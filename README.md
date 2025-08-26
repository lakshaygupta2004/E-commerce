
# 🛒 E-Commerce App

A modern **Full-Stack E-Commerce Platform** built with **Next.js 14, PostgreSQL, and Better Auth**.  
Supports authentication, product browsing, cart, and order management.  

## 🚀 Features
- 🔑 Authentication with **Better Auth** (GitHub & Google OAuth)
- 📦 Product listing and categories
- 🛍️ Add to cart & manage cart
- 📜 Orders saved to **Postgres (NeonDB)**
- 🎨 Responsive UI with modern design
- 🌐 SEO & fast SSR with Next.js

---

## ⚡ Tech Stack
- **Frontend**: Next.js 14, React, TailwindCSS  
- **Backend**: Next.js API Routes  
- **Database**: PostgreSQL (via Prisma + NeonDB)  
- **Auth**: Better Auth + OAuth (Google/GitHub)  
- **Deployment**: Vercel (Frontend + API), Neon (Database)  

---

## 🛠️ Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/lakshaygupta2004/E-commerce.git
cd E-commerce
```

### 2. Install dependencies
```
npm install
# or
yarn install
```

### 3. Setup Environment Variables
```
Create a .env file in the root directory:

# Database
DATABASE_URL="postgresql://username:password@host:port/database"

# Better Auth
BETTER_AUTH_SECRET="your-secret-key"
BETTER_AUTH_URL="http://localhost:3000"

# GitHub OAuth
GITHUB_CLIENT_ID="your-client-id"
GITHUB_CLIENT_SECRET="your-client-secret"

# Google OAuth
GOOGLE_CLIENT_ID="your-client-id"
GOOGLE_CLIENT_SECRET="your-client-secret"
```
### 4. Database Setup
```
npm db:migrate
npm db:seed
```

### 5. Run the app
```
npm run dev


Visit: http://localhost:3000
```

## 📦 Deployment

- Frontend + API → Vercel

- Database → NeonDB

- Add the same .env values in your Vercel project settings.

---

## 🤝 Contributing

- Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.