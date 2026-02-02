# Student Management System (Simple, TypeScript)

Quick local project implementing a Student entity with CRUD, OOP structure (Student class, Service, Repository, Controller).

Install and run:

```bash
npm install
npm run dev
```

Server will run on http://localhost:3000

Available endpoints:

- `POST /students` - create student (JSON body: name, email, course, year)
- `GET /students` - list all students
- `GET /students/:id` - get student by id
- `PUT /students/:id` - update student (JSON body: name, email, course, year)
- `DELETE /students/:id` - delete student
