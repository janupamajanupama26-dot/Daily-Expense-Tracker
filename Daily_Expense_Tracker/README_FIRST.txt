DAILY EXPENSE TRACKER - START HERE

This project has:
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MySQL
- Features: Add, view, edit, delete expenses; filter by category; view total expenses.

SOFTWARE YOU NEED
1. Node.js (LTS): https://nodejs.org/
2. MySQL Server and MySQL Workbench: https://dev.mysql.com/downloads/installer/
3. VS Code: https://code.visualstudio.com/

STEP 1 - CREATE THE DATABASE
1. Open MySQL Workbench.
2. Connect to your local MySQL server.
3. Open the file database/expense_tracker.sql.
4. Click the lightning bolt (Execute).
5. You should see the expense_tracker database and expenses table.

STEP 2 - SET YOUR MYSQL PASSWORD
1. Open this project folder in VS Code.
2. Open backend/.env
3. Set DB_PASSWORD to your MySQL password.
   If your MySQL root account has no password, leave it empty:
   DB_PASSWORD=
4. Save the file.

STEP 3 - START THE BACKEND
1. In VS Code, choose Terminal > New Terminal.
2. Run:
   cd backend
   npm install
   npm run dev
3. Keep this terminal open.
4. You should see: API running at http://localhost:5000
   and a message that MySQL is connected.

STEP 4 - START THE FRONTEND
1. Open a SECOND terminal in VS Code (Terminal > New Terminal).
2. Run:
   cd frontend
   npm install
   npm run dev
3. Open the URL shown, usually http://localhost:5173

IMPORTANT
- Keep BOTH terminals running while demonstrating the project.
- If MySQL connection fails, check that MySQL Server is running and that DB_PASSWORD in backend/.env is correct.
- Do not put your MySQL password in frontend files.
- The project does not include a login page because it is intentionally kept small and easy to explain.

DEMO ORDER
1. Open the dashboard and show the total.
2. Add an expense (e.g. Lunch, 120, Food, today's date).
3. Show that it appears in the expense list.
4. Edit its title or amount.
5. Filter by category.
6. Delete the expense.
7. Show the database table in MySQL Workbench.

DATABASE TABLE
expenses(
  expense_id, title, amount, category, expense_date, description
)

API ROUTES
GET    /api/expenses       - retrieve all expenses
POST   /api/expenses       - add an expense
PUT    /api/expenses/:id   - update an expense
DELETE /api/expenses/:id   - delete an expense
GET    /api/expenses/total - calculate total expenses

This is a small academic demonstration project. Test all features on your own computer before the review.
