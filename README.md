# Products Dashboard Project

This project is a professional products management dashboard built with **React**, **TypeScript**, **PrimeReact**, and **Prisma** connected to a **PostgreSQL** database. It allows you to view, search, and delete products with an interactive and responsive interface.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [License](#license)

---

## Features

- Display products in a responsive **DataTable**.
- Show product images using **PrimeReact Image** component.
- Search products by **ID** or **category**.
- **Delete** products with confirmation using **SweetAlert2**.
- Modal for search results with **loading spinner**.
- Styled with custom **dark theme** colors.
- Pagination and responsive layout for tables.
- No editing option (delete only).

---

## Tech Stack

- **Frontend**
  - React
  - TypeScript
  - PrimeReact (DataTable, Dialog, Buttons, InputText, Image, ProgressSpinner)
  - SweetAlert2 for alerts

- **Backend**
  - Node.js
  - Express
  - Prisma ORM
  - PostgreSQL

---

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd <project-folder>
```

2. Install dependencies for frontend and backend:

```bash
# Frontend
npm install

# Backend
cd backend
npm install
```

---

## Configuration

1. Create a `.env` file in the backend folder:

```env
PORT=4000
DATABASE_URL=postgresql://<DB_USER>:<DB_PASSWORD>@localhost:5432/<DB_NAME>
```

2. Adjust the `API_URL` in `frontend/src/config/api.ts`:

```ts
export const API_URL = "http://localhost:4000";
```

3. Set up your PostgreSQL database and Prisma schema. Example schema:

```prisma
model Products {
  id          Int     @id @default(autoincrement())
  name        String  @unique
  quantity    Int
  price       Float
  stock       Int
  category    String
  imageUrl    String
  description String
}
```

4. Run Prisma migration:

```bash
npx prisma migrate dev --name init
```

---

## Running the Project

### Backend

```bash
cd backend
npm run dev
```

### Frontend

```bash
cd frontend
npm run dev
```

Open your browser at `http://localhost:5173` to view the dashboard.

---

## Project Structure

```
frontend/
│
├─ src/
│  ├─ components/
│  ├─ css/
│  │   └─ PagesStyles/
│  ├─ library/primereact.ts   # Barrel export for PrimeReact components
│  ├─ pages/
│  │   ├─ Dashboard.tsx
│  │   └─ Products.tsx
│  ├─ services/
│  │   └─ Products.ts
│  ├─ types/
│  │   └─ Products.ts
│  └─ config/
│      └─ api.ts

backend/
│  ├─ index.ts
│  ├─ routes/
│  │   └─ products.ts
│  └─ prisma/
│      └─ schema.prisma
```

---

## Usage

- **Dashboard**
  - Displays all products in a DataTable with images, ID, name, price, stock, category, and delete button.
  - Search by ID or category using the input and search button.
  - Search results appear in a **modal** with a loading spinner.
  - Delete products via the **Delete** button with SweetAlert2 confirmation.

- **Adding Images**
  - Add product images by filling the `imageUrl` field in the database or API.
  - Example:

```json
{
  "id": 1,
  "name": "Laptop MSI",
  "price": 1500,
  "stock": 5,
  "category": "Electronics",
  "imageUrl": "https://i.imgur.com/yourImage.jpg"
}
```

---

## License

This project is **open-source** and free to use.

