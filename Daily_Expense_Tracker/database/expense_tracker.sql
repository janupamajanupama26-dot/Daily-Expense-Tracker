CREATE DATABASE IF NOT EXISTS expense_tracker;
USE expense_tracker;

CREATE TABLE IF NOT EXISTS expenses (
    expense_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    expense_date DATE NOT NULL,
    description VARCHAR(255)
);

-- Optional sample records for testing:
INSERT INTO expenses (title, amount, category, expense_date, description)
VALUES
('Lunch', 120.00, 'Food', '2026-12-16', 'Lunch at college'),
('Bus fare', 40.00, 'Travel', '2026-12-16', 'Travel to college');
