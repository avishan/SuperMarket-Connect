# Avi's Green Basket — SuperMarket Connect

Avi's Green Basket is a personal full-stack project I built to practice connecting a web application with a relational database and analyzing its sales and inventory data.

I developed the application using Laravel, React, TypeScript, and MySQL. The project covers the shopping process, from browsing products and managing a cart to completing a simulated purchase and generating a receipt.

I also connected the database to Power BI to explore sales performance and current inventory levels.

## Features

- Browse and search products by category
- Add products to a cart and adjust quantities
- Complete a simulated checkout (no real payments)
- Generate a receipt for each completed purchase
- Update stock quantities and record sales transactions in MySQL
- Explore sales and inventory data through Power BI dashboards

- ## Technologies Used

- **Backend:** PHP, Laravel
- **Frontend:** React, TypeScript, Tailwind CSS
- **Database:** MySQL 8.0
- **Data Analysis:** Power BI, DAX
- **Development Tools:** VS Code, MySQL Workbench, Git, GitHub

- ## Database Design

I designed a relational database to manage products, categories, users, sales, and inventory movements.

The MySQL database contains seven tables: `Roles`, `Users`, `Categories`, `Products`, `Bill`, `BillItems`, and `StockTransactions`.

Primary and foreign keys connect these tables. When a simulated purchase is completed, the application records the bill and purchased items, updates stock quantities, and creates stock transaction records.

### Database Schema

![Initial database schema](screenshots_SuperMarket/selected_screenshots/22-database-schema.png)

*Initial database design illustrating the table relationships.*

## Power BI — Sales and Inventory Analytics

I connected Power BI to the MySQL database to analyze sales and inventory data. The dashboard includes three KPIs: total revenue, total orders, and average order value. It also shows sales revenue by product category, the five highest-revenue products, and the ten products with the lowest stock quantities.

![Power BI Sales and Inventory Dashboard](screenshots_SuperMarket/selected_screenshots/19-PowerBI_Sales_Inventory_Dashboard.png)

*Power BI dashboard created using MySQL data and DAX measures.*

## Application Screenshots

### Homepage
![Avi's Green Basket homepage](screenshots_SuperMarket/selected_screenshots/1-home.png)

### Product Browsing
![Product browsing and category filtering](screenshots_SuperMarket/selected_screenshots/2-snack-section.png)

### Shopping Cart
![Shopping cart and checkout](screenshots_SuperMarket/selected_screenshots/8-avis-green-basket-checkout-button.png)

### Purchase Receipt
![Simulated checkout receipt](screenshots_SuperMarket/selected_screenshots/13-receipt-generation.png)

## Additional Technical Screenshots

### Cart Confirmation
![Confirmation before clearing the shopping cart](screenshots_SuperMarket/selected_screenshots/21-confirmation.png)

### MySQL Products Table
![Products table structure](screenshots_SuperMarket/selected_screenshots/5-structure-of-product-table.png)

### Database Transaction Verification
![Stock transaction recorded after checkout](screenshots_SuperMarket/selected_screenshots/17-Verify%20the%20stock%20movement%20associated%20with%20Bill-102.png)

### Original SQL Server Database Diagram
![Original SQL Server database relationships](screenshots_SuperMarket/selected_screenshots/23-sqlserver-diagram.png)
