# 🍔 Food Kiosk & Management System
 
A comprehensive Full Stack solution for automated ordering and real-time kitchen management.

[🌐 Live Demo](https://quiosco-comida-ten.vercel.app/admin/orders)


## 🛠️ Technical Stack

* **Framework:** Next.js (App Router) & TypeScript
* **Database & ORM:** PostgreSQL & Prisma
* **State Management:** Zustand (Cart & Global UI)
* **Validation & Schema:** Zod
* **Media Storage:** Cloudinary (Product Images)
* **Styling:** Tailwind CSS


## 🖥️ Project Interfaces

### 1. [Customer Kiosk](https://quiosco-comida-ten.vercel.app/order/cafe)

An intuitive ordering interface where customers can browse categories, manage a dynamic shopping cart (adjust quantities, view subtotals/totals), and confirm orders with their name.

### 2. [Admin Orders Panel](https://quiosco-comida-ten.vercel.app/admin/orders)

A real-time dashboard for the kitchen/staff. It displays incoming orders with full details and allows marking them as completed to update the production flow.

### 3. [Inventory Management](https://quiosco-comida-ten.vercel.app/admin/products)

A full CRUD system for the product catalog. Includes functionality to create, edit, and delete products, integrated with a search engine by name and category filtering.

### 4. [Public Order Board](https://quiosco-comida-ten.vercel.app/orders)

A customer-facing screen that displays the last 6 completed orders in real-time, providing immediate feedback on when a meal is ready for pickup.



## ⚡ Engineering Highlights

* **Hybrid Architecture:** Strategic use of Server Components for SEO/Performance and Client Components for interactivity.
* **Data Integrity:** Strict schema validation using Zod for both API routes and form handling.
* **Real-time Synchronization:** Efficient revalidation patterns to ensure orders and inventory are always up to date.
* **Asset Management:** Integrated Cloudinary SDK for optimized image uploading and delivery.

## 🚀 Local Setup

* `git clone https://github.com/FeyoChavez/food-kiosk-app.git`
* `npm install`

### Environment Configuration
* Create a `.env` file based on the provided `.env.example`:

### Plaintext
* `DATABASE_URL="your_postgresql_url"`
* `CLOUDINARY_CLOUD_NAME="your_cloud_name"`
* `CLOUDINARY_API_KEY="your_api_key"`

### Bash
* `npx prisma generate`
* `npx prisma db push`
* `npm run dev`


## 📝 Key Learning

This project focuses on the intersection of UX (User Experience) and System Reliability. Implementing a complex cart system with Zustand and ensuring the backend remains consistent with Prisma were the primary engineering challenges solved.
