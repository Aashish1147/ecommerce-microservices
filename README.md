# Enterprise E-Commerce Microservices Suite 🚀

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Spring Cloud](https://img.shields.io/badge/Spring%20Cloud-2023.0.1-blue.svg)](https://spring.io/projects/spring-cloud)
[![Java](https://img.shields.io/badge/Java-17%2B-orange.svg)](https://www.oracle.com/java/)
[![React](https://img.shields.io/badge/React-18.3-cyan.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.2-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An enterprise-grade e-commerce application engineered with a distributed **Microservices Architecture** utilizing Spring Boot 3, Spring Cloud (Eureka, API Gateway, OpenFeign), Spring Data JPA, and a high-performance **React SPA** (Vite + Tailwind CSS).

---

## 📸 Interface Preview

![Enterprise E-Commerce Dashboard](assets/dashboard_preview.jpg)

---

## 🏛️ System Architecture

```
                                +-----------------------------------+
                                |      React Frontend (Vite)        |
                                |     http://localhost:5173         |
                                +-----------------+-----------------+
                                                  | (HTTP / REST)
                                                  v
                                +-----------------------------------+
                                |     Spring Cloud API Gateway      |
                                |      http://localhost:8080        |
                                |     (JWT Route Filtering)         |
                                +--------+-----------------+--------+
                                         |                 |
                                         v                 v
+-----------------------+      +---------+-------+   +-----+-----------------+
| Eureka Discovery Server|      | Product Service |   |    Order Service      |
| http://localhost:8761 |<-----+ Port 8081       |   | Port 8082             |
| (Service Discovery)   |<-----+ (Catalog & Stock)|   | (Checkout & OpenFeign)|
+-----------------------+      +-----------------+   +----------+------------+
                                                                | (OpenFeign)
                                                                +--> (Stock Reduction)
```

---

## 📦 Microservices Breakdown

| Microservice | Port | Tech Stack | Role & Functionality |
| :--- | :--- | :--- | :--- |
| **Eureka Server** | `8761` | Spring Cloud Netflix Eureka | Centralized Service Registry & Discovery Server. |
| **API Gateway** | `8080` | Spring Cloud Gateway, JWT | Single Entry Point, Load Balancing (`lb://`), CORS handling, and JWT Bearer token validation. |
| **Product Service** | `8081` | Spring Boot 3, JPA, H2/MySQL, Actuator | Manages product catalog, categories, inventory stock levels, and stock deduction. |
| **Order Service** | `8082` | Spring Boot 3, JPA, OpenFeign | Handles cart checkout, order placement, stock verification, and OpenFeign inter-service calls. |
| **Frontend SPA** | `5173` | React 18, Vite, Tailwind CSS, Axios | Glassmorphism UI with Catalog, Product Modal, Cart Drawer, and Order History Dashboard. |

---

## 💾 Database Schema

### Product DB (`products`, `categories`)
- **`categories`**: `id` (PK), `name`, `description`
- **`products`**: `id` (PK), `name`, `description`, `price`, `stock_quantity`, `category_id` (FK), `image_url`

### Order DB (`orders`, `order_items`)
- **`orders`**: `id` (PK), `user_email`, `total_amount`, `status`, `created_at`
- **`order_items`**: `id` (PK), `order_id` (FK), `product_id`, `product_name`, `quantity`, `price`

---

## ⚡ Inter-Service Communication (OpenFeign)

When an order is submitted:
1. `Order Service` calls `Product Service` via `ProductClient` (`@FeignClient("product-service")`) to fetch unit price and check stock.
2. If stock is available, `Order Service` saves the order and invokes `/api/products/{id}/reduce-stock` to deduct inventory in real time.

---

## 🚀 Getting Started

### Prerequisites
- **JDK 17+** (Java 17, 21, or 26)
- **Apache Maven 3.8+**
- **Node.js 18+** & **npm**

---

### Step-by-Step Execution Guide

#### 1. Clone the Repository
```bash
git clone https://github.com/your-username/ecommerce-microservices.git
cd ecommerce-microservices
```

#### 2. Start Eureka Discovery Server
```bash
cd eureka-server
mvn spring-boot:run
```
*Access Eureka Console:* [http://localhost:8761](http://localhost:8761)

#### 3. Start Product Service
```bash
cd ../product-service
mvn spring-boot:run
```
*Direct API Base:* `http://localhost:8081`

#### 4. Start Order Service
```bash
cd ../order-service
mvn spring-boot:run
```
*Direct API Base:* `http://localhost:8082`

#### 5. Start API Gateway
```bash
cd ../api-gateway
mvn spring-boot:run
```
*Gateway Base:* `http://localhost:8080`

#### 6. Start React Frontend
```bash
cd ../frontend
npm install
npm run dev
```
*Access Web UI:* [http://localhost:5173](http://localhost:5173)

---

## 🛡️ API Endpoints Summary

### API Gateway (`http://localhost:8080`)
- `POST /api/auth/login` - Authenticate & obtain JWT Bearer Token
- `GET /api/products` - List products (supports `?categoryId=1` and `?search=query`)
- `GET /api/products/{id}` - Get product details by ID
- `GET /api/categories` - List categories
- `POST /api/orders` - Place order (requires JWT Authorization header)
- `GET /api/orders?userEmail=customer@enterprise.com` - View order history

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
