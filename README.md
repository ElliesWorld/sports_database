# Sports Database

A REST API built with Node.js, Express, and PostgreSQL to manage player scores and game statistics.

## **TECHNOLOGIES USED**

* **Node.js** - JavaScript
* **Express.js** - Web framework
* **PostgreSQL** - Database
* **Docker** - Container
* **pgAdmin** - Database management
* **dotenv** - Environment variables

## **SETUP**

1. Start Docker: `docker-compose up -d`
2. Open pgAdmin at `http://localhost:8080` (login: admin@example.com / admin)
3. Create server connection (host: postgres, database: sports_data, user: athlete, password: password)
4. Run `db.sql` in Query Tool
5. Create `.env` file with database credentials
6. Install dependencies: `npm install`
7. Start server: `node index.js`

### **Tasks (GET)**

* `GET /players-scores` - List all players and their scores
* `GET /top-players` - Top 3 players with highest total scores
* `GET /inactive-players` - Players who haven't played any games
* `GET /popular-genres` - Most popular game genres
* `GET /recent-players` - Players who joined in last 30 days
* `GET /favorite-games` - Each player's favorite game

### **CRUD Operations**

* `POST /players` - Create new player
* `POST /games` - Create new game
* `POST /scores` - Create new score
* `PUT /players/:id` - Update player
* `DELETE /players/:id` - Delete player

## **TESTING WITH INSOMNIA**

### **GET Requests**

1. Create new request
2. Set method to GET
3. Enter URL (example: `http://localhost:3000/players-scores`)
4. Click Send

### **POST Requests**

1. Create new request
2. Set method to POST
3. Enter URL (example: `http://localhost:3000/players`)
4. Select Body → JSON
5. Add JSON data:

```json
{
  "id": 7,
  "name": "Mbappé",
  "join_date": "2025-10-06"
}
```

6. Click Send

### **PUT Requests**

1. Set method to PUT
2. Enter URL with ID (example: `http://localhost:3000/players/7`)
3. Select Body → JSON
4. Add updated data
5. Click Send

### **DELETE Requests**

1. Set method to DELETE
2. Enter URL with ID (example: `http://localhost:3000/players/7`)
3. Click Send

## 📚 Learning Objectives

This project demonstrates:
- ✅ PostgreSQL database design with relationships
- ✅ SQL queries (INNER JOIN, LEFT JOIN, GROUP BY, aggregate functions)
- ✅ RESTful API design
- ✅ Express.js routing
- ✅ Environment variable management
- ✅ Async/await with database queries
- ✅ Error handling in Node.js


