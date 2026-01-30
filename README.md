# Todo App

A simple and efficient Todo application built with Node.js, Express.js, and MongoDB.

## Features

- Create new todos
- View all todos
- Update existing todos
- Delete todos
- RESTful API endpoints
- MongoDB database integration

## Project Structure

```
ToDo App/
├── package.json
├── server.js
├── config/
│   └── database.js
├── controllers/
│   ├── createTodo.js
│   ├── deleteTodo.js
│   ├── getTodo.js
│   └── updateTodo.js
├── models/
│   └── Todo.js
└── routes/
    └── todos.js
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Raaghav-09/Todo-App.git
cd Todo-App
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory and add your MongoDB connection string:
```
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

4. Start the server:
```bash
npm start
```

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose (ODM)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).