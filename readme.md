### Local Setup and Deployment Guide
Follow these steps to initialize the development environment and get the server up and running.

1. Project Initialization
To begin, you must prepare the Node.js environment by generating the base configuration file:
attempt
start npm -y init
Use the code with caution.

2. Installing Dependencies
This project uses a robust stack for handling servers, environment variables, and databases (SQL and NoSQL). Run the following command to install the necessary packages:
attempt
npm install express dotenv mongoose pg
Use the code with caution.

3. Module Configuration
To enable modern JavaScript syntax (ES Modules) and allow the use of import instead of require, ensure that your package.json file includes the following property:
json
{
"type": "module"
}
Use the code with caution.

4. Server Execution
Once you have configured the environment variables in your .env file, you can start the service by running the main entry point:
attempt
node src/server.js
Use the code with caution.

🗄️ Database Architecture
The database design has been implemented using a Third Normal Form (3NF) model. This approach ensures data integrity through the following principles:
Elimination of redundancies: Unnecessary data duplication across multiple tables is avoided.
Functional independence: Each attribute depends exclusively on the primary key, ensuring that the data is purely transitional.
Integrity optimization: Facilitates system maintenance and scalability by normalizing the relationships between entities.

the tables:
users, supplier, sku_product, products, transactions, categories, fk_products_transactions

📑 API Documentation
To facilitate resource consumption, the operation of each terminal is detailed in our Postman documentation. There you will find:
The allowed HTTP methods (GET, POST, PUT, DELETE).

Request body structures (JSON).
Response codes and error handling.

