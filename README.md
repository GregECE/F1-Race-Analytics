# Lab3 - Web API with REST & Express.js

**Team Members**  
- Maxime Sourdin : maxime.sourdin@edu.ece.fr  
- Grégoire Marchal : gregoire.marchal@edu.ece.fr  

---

## Short Description

The goal of this lab is to build a **Web API** using **Node.js** and **Express**.

The application uses a **modular structure** with Express routers, handles HTTP requests for RESTful endpoints, and includes **unit tests** to validate API behavior. 

---

## Prerequisites

- **Node.js**
- **npm** or another Node.js package manager
- Install **Express**

Optional but recommended:

- **Nodemon** for automatic server restarts during development

## Usage instructions

### Start the server

During development, you can use **nodemon** to automatically restart the server when files change:

```bash
npm run dev
```

Or start the server normally with:

```bash
npm start
```

The server will run at: [http://localhost:8080](http://localhost:8080)

### Running unit tests

Unit tests have been implemented for all main API routes. To run the tests:

```bash
npm test
```

You should see output showing which tests passed for **Articles API** and **Comments API**.

### Articles

**List all articles**
```bash
curl http://localhost:8080/articles
```

**Create a new article**
```bash
curl -X POST http://localhost:8080/articles \
-H "Content-Type: application/json" \
-d '{"title":"New Article","content":"Article content","author":"Author Name"}'
```

**Get a specific article**
```bash
curl http://localhost:8080/articles/<articleId>
```

### Comments

**Add a comment to an article**
```bash
curl -X POST http://localhost:8080/articles/<articleId>/comments \
-H "Content-Type: application/json" \
-d '{"content":"Great article!","author":"Commenter"}'
```

**Get all comments for an article**
```bash
curl http://localhost:8080/articles/<articleId>/comments
```

**Get a specific comment**
```bash
curl http://localhost:8080/articles/<articleId>/comments/<co