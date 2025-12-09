# Todo App - Full Stack Application

A full-stack todo application built with Node.js, Express.js, React.js, Redux Toolkit, and TypeScript. This application allows users to manage tasks across multiple categories with features like filtering, sorting, and CRUD operations.

## Features

### User Stories Implemented

✅ Create a new todo item with title, description, and due date  
✅ Assign a category to each todo item  
✅ View all todo items grouped by their categories  
✅ Mark a todo item as complete or incomplete  
✅ Edit the details of an existing todo item  
✅ Delete a todo item  
✅ Create new categories for organizing todo items  
✅ Filter todo items by completion status (all, active, completed)  
✅ Sort todo items by due date or creation date  

### Additional Features

- **Visual Indicators**: Color-coded categories with customizable colors
- **Overdue Detection**: Visual highlighting for overdue todos
- **Responsive Design**: Mobile-friendly interface
- **Error Handling**: Comprehensive error handling on both frontend and backend
- **Input Validation**: Server-side validation for all inputs
- **Type Safety**: Full TypeScript implementation

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **In-memory Database** - Simple data storage (can be easily replaced with a traditional database)

### Frontend
- **React.js** - UI library
- **Redux Toolkit** - State management
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **CSS3** - Styling

## Project Structure

```
Todo/
├── backend/
│   ├── src/
│   │   ├── index.ts           # Express server entry point
│   │   ├── database.ts         # In-memory database
│   │   ├── types/
│   │   │   └── index.ts        # TypeScript type definitions
│   │   ├── routes/
│   │   │   ├── todos.ts        # Todo CRUD routes
│   │   │   └── categories.ts   # Category CRUD routes
│   │   └── middleware/
│   │       └── validation.ts   # Input validation middleware
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── TodoForm.tsx
│   │   │   ├── TodoItem.tsx
│   │   │   ├── TodoList.tsx
│   │   │   ├── CategoryForm.tsx
│   │   │   ├── CategoryList.tsx
│   │   │   └── FilterSortBar.tsx
│   │   ├── store/              # Redux store and slices
│   │   │   ├── store.ts
│   │   │   ├── todoSlice.ts
│   │   │   ├── categorySlice.ts
│   │   │   └── hooks.ts
│   │   ├── types/              # TypeScript type definitions
│   │   ├── utils/              # Helper functions
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## Setup Instructions

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** package manager

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The backend server will run on `http://localhost:3001`

   Alternatively, you can build and run in production mode:
   ```bash
   npm run build
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory (in a new terminal):
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend application will run on `http://localhost:3000`

   The Vite dev server is configured to proxy API requests to the backend.

### Building for Production

#### Backend
```bash
cd backend
npm run build
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

The built files will be in the `dist` directory.

## API Endpoints

### Todos

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get a specific todo
- `POST /api/todos` - Create a new todo
  ```json
  {
    "title": "Todo title",
    "description": "Todo description",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "categoryId": "1"
  }
  ```
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

### Categories

- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get a specific category
- `POST /api/categories` - Create a new category
  ```json
  {
    "name": "Category name",
    "color": "#3b82f6"
  }
  ```
- `PUT /api/categories/:id` - Update a category
- `DELETE /api/categories/:id` - Delete a category

### Health Check

- `GET /api/health` - Server health check

## Usage

1. **Create Categories**: Start by creating categories to organize your todos. Click the "+ New Category" button in the sidebar.

2. **Create Todos**: Click the "+ New Todo" button to create a new todo item. Fill in the title, description, due date, and select a category.

3. **Manage Todos**: 
   - Click the checkbox to mark a todo as complete/incomplete
   - Click "Edit" to modify a todo
   - Click "Delete" to remove a todo

4. **Filter Todos**: Use the filter buttons (All, Active, Completed) to view todos by status.

5. **Sort Todos**: Use the sort dropdown to sort todos by due date or creation date.

6. **Manage Categories**: Edit or delete categories from the sidebar. Note: Categories with associated todos cannot be deleted.

## Error Handling

The application includes comprehensive error handling:

- **Backend**: Input validation middleware validates all requests
- **Frontend**: Error messages are displayed to users
- **API Errors**: Proper HTTP status codes and error messages

## TypeScript

Both frontend and backend are fully typed with TypeScript:

- Strict type checking enabled
- Shared type definitions for consistency
- Type-safe Redux state management
- Type-safe API calls

## Future Enhancements

Potential improvements for production use:

- Replace in-memory database with PostgreSQL/MongoDB
- Add user authentication and authorization
- Add pagination for large todo lists
- Add search functionality
- Add drag-and-drop reordering
- Add todo priorities
- Add file attachments
- Add recurring todos
- Add todo sharing/collaboration

## License

This project is created for assessment purposes.

