# 📦 Database Task - REST API with Express.js & MongoDB

## 📌 Assignment Title
**Database Task**

## 🎯 Objective
Create a REST API using **Mongoose Schema** and **Model** to perform CRUD operations on a MongoDB database.

---

## 🛠 Tech Stack
- **Node.js** - JavaScript runtime
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Nodemon** - Development tool for automatic server restart

---

## 🚀 Features
- Create, Read, Update, and Delete posts.
- Schema-based data model with **Mongoose**.
- REST API endpoints for easy integration.

---

## 📂 Project Structure
```
project/
│── server.js
│── package.json
│── routes/
│   └── postRoutes.js
│── models/
│   └── postModel.js
│── .env
```
---

## ⚙️ Installation & Setup

1️⃣ Clone the repository:
```bash
git clone <your-repo-link>
```

2️⃣ Install dependencies:
```bash
npm install
```

3️⃣ Create a `.env` file and add your MongoDB connection string:
```
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

4️⃣ Start the server:
```bash
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint       | Description |
|--------|---------------|-------------|
| GET    | `/getPosts`   | Retrieve all posts |
| POST   | `/addPosts`   | Add a new post |
| DELETE | `/delPosts`   | Delete a post by ID |
| PATCH  | `/post/:id`   | Update a post by ID |

---

## 📑 Example API Usage

**POST /addPosts**
```json
{
  "title": "My First Post",
  "content": "This is the content of the post."
}
```

**Response:**
```json
{
  "message": "Post created successfully",
  "data": {
    "_id": "60f9f3b5e8b9a20015a2c9b1",
    "title": "My First Post",
    "content": "This is the content of the post."
  }
}
```

---

## 🧪 Postman

API tested using Postman. Screenshots of API requests and responses:

![alt text](./media/getposts.png)
![alt text](./media/addpost.png)
![alt text](./media/patch.png)
![alt text](./media/delete.png)

---


