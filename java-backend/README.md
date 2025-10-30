# Otrujjah Perfume Store - Java Backend

This is a Spring Boot backend application for the Otrujjah Perfume Store.

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- MySQL 8.0 or higher

## Database Setup

1. Create a MySQL database named `perfume_store_db`
2. Update the database credentials in `src/main/resources/application.properties` if needed
3. Run the SQL script `perfume_store_database.sql` to create the tables and insert initial data

## Configuration

Update the following properties in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/perfume_store_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=As120340560
```

## Build and Run

1. Navigate to the project directory:
   ```
   cd java-backend
   ```

2. Build the project:
   ```
   mvn clean package
   ```

3. Run the application:
   ```
   java -jar target/perfume-store-0.0.1-SNAPSHOT.jar
   ```

   Or use Maven to run directly:
   ```
   mvn spring-boot:run
   ```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/signin` - Login and get JWT token

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/search?name={name}` - Search products by name
- `POST /api/products` - Create a new product (ADMIN only)
- `PUT /api/products/{id}` - Update a product (ADMIN only)
- `DELETE /api/products/{id}` - Delete a product (ADMIN only)

### Orders
- `GET /api/orders` - Get all orders for authenticated user
- `GET /api/orders/{id}` - Get order by ID for authenticated user
- `POST /api/orders` - Create a new order
- `PUT /api/orders/{id}` - Update an order (status only)
- `PUT /api/orders/{id}/cancel` - Cancel an order
- `GET /api/orders/admin/all` - Get all orders (ADMIN only)
- `GET /api/orders/admin/{id}` - Get any order by ID (ADMIN only)
- `PUT /api/orders/admin/{id}` - Update any order (ADMIN only)
- `DELETE /api/orders/admin/{id}` - Delete an order (ADMIN only)

### Users
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update current user profile
- `GET /api/users` - Get all users (ADMIN only)
- `GET /api/users/{id}` - Get user by ID (ADMIN only)
- `PUT /api/users/{id}` - Update any user (ADMIN only)
- `DELETE /api/users/{id}` - Delete user (ADMIN only)

## Admin Credentials

- Email: ad9002500@gmail.com
- Password: As120340560

## JWT Token

After successful login, use the JWT token in the Authorization header for protected endpoints:
```
Authorization: Bearer <your-jwt-token>
```