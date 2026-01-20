-- Company Database Schema
-- For Claude Code Demo: SQL Natural Language Challenge

CREATE TABLE IF NOT EXISTS cities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    timezone VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS office_locations (
    id SERIAL PRIMARY KEY,
    city_id INTEGER REFERENCES cities(id),
    address VARCHAR(255) NOT NULL,
    floor_count INTEGER NOT NULL,
    capacity INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    budget DECIMAL(15,2) NOT NULL,
    office_id INTEGER REFERENCES office_locations(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    hire_date DATE NOT NULL,
    department_id INTEGER REFERENCES departments(id),
    manager_id INTEGER REFERENCES employees(id),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS salaries (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER REFERENCES employees(id),
    amount DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'EUR',
    effective_from DATE NOT NULL,
    effective_to DATE,
    is_current BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS salary_history (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER REFERENCES employees(id),
    old_amount DECIMAL(12,2),
    new_amount DECIMAL(12,2) NOT NULL,
    old_department_id INTEGER REFERENCES departments(id),
    new_department_id INTEGER REFERENCES departments(id),
    change_type VARCHAR(50) NOT NULL,
    change_date DATE NOT NULL,
    reason VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS lunch_menus (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(6,2) NOT NULL,
    is_vegetarian BOOLEAN DEFAULT false,
    is_vegan BOOLEAN DEFAULT false,
    is_gluten_free BOOLEAN DEFAULT false,
    available_day INTEGER CHECK (available_day BETWEEN 1 AND 5),
    office_id INTEGER REFERENCES office_locations(id)
);

CREATE TABLE IF NOT EXISTS lunch_preferences (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER REFERENCES employees(id),
    menu_id INTEGER REFERENCES lunch_menus(id),
    preference_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(employee_id, preference_date)
);

CREATE INDEX idx_employees_department ON employees(department_id);
CREATE INDEX idx_employees_manager ON employees(manager_id);
CREATE INDEX idx_salaries_employee ON salaries(employee_id);
CREATE INDEX idx_salary_history_employee ON salary_history(employee_id);
CREATE INDEX idx_salary_history_date ON salary_history(change_date);
CREATE INDEX idx_lunch_preferences_employee ON lunch_preferences(employee_id);
CREATE INDEX idx_lunch_preferences_date ON lunch_preferences(preference_date);
