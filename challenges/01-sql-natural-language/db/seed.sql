-- Seed Data for SQL Natural Language Challenge
-- 100+ employees with realistic company data

-- Cities
INSERT INTO cities (name, country, timezone) VALUES
('Berlin', 'Germany', 'Europe/Berlin'),
('Munich', 'Germany', 'Europe/Berlin'),
('Hamburg', 'Germany', 'Europe/Berlin'),
('Vienna', 'Austria', 'Europe/Vienna'),
('Zurich', 'Switzerland', 'Europe/Zurich');

-- Office Locations
INSERT INTO office_locations (city_id, address, floor_count, capacity) VALUES
(1, 'Alexanderplatz 1', 12, 500),
(2, 'Marienplatz 15', 8, 300),
(3, 'Jungfernstieg 22', 6, 200),
(4, 'Stephansplatz 8', 10, 400),
(5, 'Bahnhofstrasse 45', 15, 600);

-- Departments
INSERT INTO departments (name, budget, office_id) VALUES
('Engineering', 5000000.00, 1),
('Product', 2000000.00, 1),
('Sales', 3000000.00, 2),
('Marketing', 1500000.00, 3),
('HR', 800000.00, 4),
('Finance', 1200000.00, 5),
('Operations', 900000.00, 1),
('Legal', 600000.00, 4),
('Customer Support', 700000.00, 2),
('Data Science', 2500000.00, 1);

-- Generate 120 employees with various attributes
-- First insert managers (no manager_id)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Anna', 'Mueller', 'anna.mueller@company.com', '2018-03-15', 1, NULL, true),
('Thomas', 'Schmidt', 'thomas.schmidt@company.com', '2017-06-01', 2, NULL, true),
('Maria', 'Weber', 'maria.weber@company.com', '2019-01-10', 3, NULL, true),
('Michael', 'Bauer', 'michael.bauer@company.com', '2016-11-20', 4, NULL, true),
('Sandra', 'Fischer', 'sandra.fischer@company.com', '2018-08-05', 5, NULL, true),
('Peter', 'Wagner', 'peter.wagner@company.com', '2017-02-28', 6, NULL, true),
('Laura', 'Hoffmann', 'laura.hoffmann@company.com', '2019-05-15', 7, NULL, true),
('Stefan', 'Schulz', 'stefan.schulz@company.com', '2018-09-01', 8, NULL, true),
('Julia', 'Becker', 'julia.becker@company.com', '2020-01-15', 9, NULL, true),
('Markus', 'Koch', 'markus.koch@company.com', '2019-07-01', 10, NULL, true);

-- Engineering team (reporting to Anna Mueller - id 1)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Felix', 'Klein', 'felix.klein@company.com', '2020-02-01', 1, 1, true),
('Sophie', 'Richter', 'sophie.richter@company.com', '2021-03-15', 1, 1, true),
('David', 'Wolf', 'david.wolf@company.com', '2019-08-10', 1, 1, true),
('Emma', 'Zimmermann', 'emma.zimmermann@company.com', '2022-01-05', 1, 1, true),
('Lukas', 'Braun', 'lukas.braun@company.com', '2020-06-20', 1, 1, true),
('Lena', 'Hartmann', 'lena.hartmann@company.com', '2021-09-01', 1, 1, true),
('Jonas', 'Krueger', 'jonas.krueger@company.com', '2019-11-15', 1, 1, true),
('Hannah', 'Lange', 'hannah.lange@company.com', '2022-04-01', 1, 1, true),
('Tim', 'Werner', 'tim.werner@company.com', '2020-10-10', 1, 1, true),
('Nina', 'Meier', 'nina.meier@company.com', '2021-07-25', 1, 1, true),
('Paul', 'Schmitt', 'paul.schmitt@company.com', '2023-01-10', 1, 1, true),
('Lisa', 'Neumann', 'lisa.neumann@company.com', '2022-08-15', 1, 1, true),
('Max', 'Schwarz', 'max.schwarz@company.com', '2020-03-01', 1, 1, true),
('Sarah', 'Keller', 'sarah.keller@company.com', '2021-12-01', 1, 1, true),
('Leon', 'Berger', 'leon.berger@company.com', '2023-03-20', 1, 1, true);

-- Product team (reporting to Thomas Schmidt - id 2)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Mia', 'Fuchs', 'mia.fuchs@company.com', '2020-04-15', 2, 2, true),
('Ben', 'Vogel', 'ben.vogel@company.com', '2021-02-01', 2, 2, true),
('Lea', 'Frank', 'lea.frank@company.com', '2019-09-20', 2, 2, true),
('Jan', 'Schreiber', 'jan.schreiber@company.com', '2022-06-10', 2, 2, true),
('Emilia', 'Sommer', 'emilia.sommer@company.com', '2020-11-05', 2, 2, true),
('Finn', 'Winter', 'finn.winter@company.com', '2021-08-20', 2, 2, true),
('Clara', 'Huber', 'clara.huber@company.com', '2023-02-15', 2, 2, true),
('Noah', 'Kaiser', 'noah.kaiser@company.com', '2022-09-01', 2, 2, true);

-- Sales team (reporting to Maria Weber - id 3)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Emily', 'Baumann', 'emily.baumann@company.com', '2019-05-01', 3, 3, true),
('Alexander', 'Roth', 'alexander.roth@company.com', '2020-08-15', 3, 3, true),
('Charlotte', 'Beck', 'charlotte.beck@company.com', '2021-01-10', 3, 3, true),
('Elias', 'Lorenz', 'elias.lorenz@company.com', '2019-12-01', 3, 3, true),
('Amelie', 'Seidel', 'amelie.seidel@company.com', '2022-03-25', 3, 3, true),
('Luis', 'Stein', 'luis.stein@company.com', '2020-07-10', 3, 3, true),
('Victoria', 'Otto', 'victoria.otto@company.com', '2021-10-15', 3, 3, true),
('Moritz', 'Graf', 'moritz.graf@company.com', '2023-01-05', 3, 3, true),
('Antonia', 'Heinrich', 'antonia.heinrich@company.com', '2022-05-20', 3, 3, true),
('Jakob', 'Kraus', 'jakob.kraus@company.com', '2020-02-28', 3, 3, true);

-- Marketing team (reporting to Michael Bauer - id 4)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Sophia', 'Schuster', 'sophia.schuster@company.com', '2020-09-01', 4, 4, true),
('Henry', 'Engel', 'henry.engel@company.com', '2021-04-15', 4, 4, true),
('Ella', 'Brandt', 'ella.brandt@company.com', '2019-07-20', 4, 4, true),
('Oskar', 'Haas', 'oskar.haas@company.com', '2022-01-10', 4, 4, true),
('Marie', 'Krause', 'marie.krause@company.com', '2021-06-05', 4, 4, true),
('Theo', 'Vogt', 'theo.vogt@company.com', '2023-04-01', 4, 4, true);

-- HR team (reporting to Sandra Fischer - id 5)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Isabella', 'Scholz', 'isabella.scholz@company.com', '2020-05-10', 5, 5, true),
('Anton', 'Koenig', 'anton.koenig@company.com', '2021-11-01', 5, 5, true),
('Pauline', 'Lang', 'pauline.lang@company.com', '2019-10-15', 5, 5, true),
('Erik', 'Hahn', 'erik.hahn@company.com', '2022-07-20', 5, 5, true);

-- Finance team (reporting to Peter Wagner - id 6)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Frieda', 'Ludwig', 'frieda.ludwig@company.com', '2020-01-05', 6, 6, true),
('Leonard', 'Dietrich', 'leonard.dietrich@company.com', '2021-03-20', 6, 6, true),
('Johanna', 'Boehm', 'johanna.boehm@company.com', '2019-06-10', 6, 6, true),
('Vincent', 'Albrecht', 'vincent.albrecht@company.com', '2022-09-15', 6, 6, true),
('Helena', 'Franke', 'helena.franke@company.com', '2023-02-01', 6, 6, true);

-- Operations team (reporting to Laura Hoffmann - id 7)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Carl', 'Simon', 'carl.simon@company.com', '2020-06-15', 7, 7, true),
('Greta', 'Schroeder', 'greta.schroeder@company.com', '2021-09-10', 7, 7, true),
('Bruno', 'Kuhn', 'bruno.kuhn@company.com', '2019-04-05', 7, 7, true),
('Ida', 'Weiss', 'ida.weiss@company.com', '2022-12-01', 7, 7, true);

-- Legal team (reporting to Stefan Schulz - id 8)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Leopold', 'Peters', 'leopold.peters@company.com', '2020-08-20', 8, 8, true),
('Luise', 'Jung', 'luise.jung@company.com', '2021-05-15', 8, 8, true),
('Arthur', 'Moeller', 'arthur.moeller@company.com', '2022-02-28', 8, 8, true);

-- Customer Support team (reporting to Julia Becker - id 9)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Mathilda', 'Walter', 'mathilda.walter@company.com', '2020-10-01', 9, 9, true),
('Richard', 'Pfeiffer', 'richard.pfeiffer@company.com', '2021-07-10', 9, 9, true),
('Romy', 'Winkler', 'romy.winkler@company.com', '2019-12-20', 9, 9, true),
('Valentin', 'Born', 'valentin.born@company.com', '2022-04-15', 9, 9, true),
('Agnes', 'Pohl', 'agnes.pohl@company.com', '2023-01-20', 9, 9, true),
('Bastian', 'Busch', 'bastian.busch@company.com', '2021-02-05', 9, 9, true);

-- Data Science team (reporting to Markus Koch - id 10)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Carla', 'Horn', 'carla.horn@company.com', '2020-03-10', 10, 10, true),
('Daniel', 'Voigt', 'daniel.voigt@company.com', '2021-06-25', 10, 10, true),
('Nora', 'Sauer', 'nora.sauer@company.com', '2019-09-05', 10, 10, true),
('Frederik', 'Arnold', 'frederik.arnold@company.com', '2022-08-10', 10, 10, true),
('Vera', 'Wolff', 'vera.wolff@company.com', '2021-11-20', 10, 10, true),
('Gustav', 'Kunz', 'gustav.kunz@company.com', '2023-03-05', 10, 10, true),
('Annika', 'Jansen', 'annika.jansen@company.com', '2020-12-15', 10, 10, true),
('Robert', 'Maier', 'robert.maier@company.com', '2022-01-25', 10, 10, true);

-- More Engineering employees (some inactive)
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Kevin', 'Mueller', 'kevin.mueller@company.com', '2018-05-01', 1, 1, false),
('Christina', 'Hofer', 'christina.hofer@company.com', '2017-09-15', 1, 1, false),
('Tobias', 'Eder', 'tobias.eder@company.com', '2019-02-20', 1, 1, true),
('Sabrina', 'Gruber', 'sabrina.gruber@company.com', '2020-07-05', 1, 1, true),
('Patrick', 'Reiter', 'patrick.reiter@company.com', '2021-10-10', 1, 1, true),
('Katharina', 'Leitner', 'katharina.leitner@company.com', '2022-03-15', 1, 1, true),
('Marco', 'Steiner', 'marco.steiner@company.com', '2023-05-01', 1, 1, true),
('Vanessa', 'Egger', 'vanessa.egger@company.com', '2020-09-20', 1, 1, true),
('Dennis', 'Holzer', 'dennis.holzer@company.com', '2021-01-05', 1, 1, true),
('Melanie', 'Wirth', 'melanie.wirth@company.com', '2019-06-15', 1, 1, true);

-- Additional Sales employees
INSERT INTO employees (first_name, last_name, email, hire_date, department_id, manager_id, is_active) VALUES
('Andreas', 'Stadler', 'andreas.stadler@company.com', '2018-11-10', 3, 3, true),
('Simone', 'Pichler', 'simone.pichler@company.com', '2019-03-25', 3, 3, true),
('Christian', 'Wimmer', 'christian.wimmer@company.com', '2020-05-30', 3, 3, false),
('Bianca', 'Moser', 'bianca.moser@company.com', '2021-08-15', 3, 3, true),
('Florian', 'Auer', 'florian.auer@company.com', '2022-11-01', 3, 3, true);

-- Current salaries for all employees
INSERT INTO salaries (employee_id, amount, currency, effective_from, is_current)
SELECT id,
    CASE 
        WHEN department_id = 1 THEN 65000 + (random() * 35000)::int
        WHEN department_id = 2 THEN 60000 + (random() * 30000)::int
        WHEN department_id = 3 THEN 50000 + (random() * 40000)::int
        WHEN department_id = 4 THEN 48000 + (random() * 25000)::int
        WHEN department_id = 5 THEN 45000 + (random() * 20000)::int
        WHEN department_id = 6 THEN 55000 + (random() * 30000)::int
        WHEN department_id = 7 THEN 42000 + (random() * 18000)::int
        WHEN department_id = 8 THEN 70000 + (random() * 30000)::int
        WHEN department_id = 9 THEN 38000 + (random() * 15000)::int
        WHEN department_id = 10 THEN 75000 + (random() * 40000)::int
        ELSE 50000
    END,
    'EUR',
    hire_date,
    true
FROM employees
WHERE manager_id IS NOT NULL;

-- Manager salaries (higher)
INSERT INTO salaries (employee_id, amount, currency, effective_from, is_current)
SELECT id,
    CASE 
        WHEN department_id = 1 THEN 120000
        WHEN department_id = 2 THEN 110000
        WHEN department_id = 3 THEN 105000
        WHEN department_id = 4 THEN 95000
        WHEN department_id = 5 THEN 90000
        WHEN department_id = 6 THEN 100000
        WHEN department_id = 7 THEN 85000
        WHEN department_id = 8 THEN 115000
        WHEN department_id = 9 THEN 80000
        WHEN department_id = 10 THEN 125000
        ELSE 100000
    END,
    'EUR',
    hire_date,
    true
FROM employees
WHERE manager_id IS NULL;

-- Salary history (raises and department changes in the last 2 years)
INSERT INTO salary_history (employee_id, old_amount, new_amount, old_department_id, new_department_id, change_type, change_date, reason) VALUES
(11, 55000, 65000, 1, 1, 'RAISE', '2024-01-15', 'Annual performance review'),
(12, 48000, 58000, 1, 1, 'RAISE', '2024-03-01', 'Promotion to senior'),
(13, 62000, 72000, 1, 1, 'RAISE', '2023-09-01', 'Market adjustment'),
(14, 45000, 52000, 1, 1, 'RAISE', '2024-06-15', 'Annual review'),
(15, 50000, 60000, 1, 1, 'RAISE', '2023-12-01', 'Promotion'),
(26, 45000, 55000, 2, 2, 'RAISE', '2024-02-01', 'Annual review'),
(27, 52000, 62000, 2, 2, 'RAISE', '2023-08-15', 'Promotion to lead'),
(34, 48000, 58000, 3, 3, 'RAISE', '2024-04-01', 'Performance bonus'),
(35, 55000, 68000, 3, 3, 'RAISE', '2023-07-01', 'Exceeded targets'),
(44, 42000, 50000, 4, 4, 'RAISE', '2024-01-01', 'Annual review'),
(16, 52000, 60000, 1, 1, 'RAISE', '2024-05-01', 'Skill upgrade'),
(17, 58000, 70000, 1, 1, 'RAISE', '2023-11-15', 'Key project delivery'),
(18, 42000, 55000, 1, 1, 'RAISE', '2024-07-01', 'Promotion'),
(28, 55000, 62000, 2, 2, 'RAISE', '2024-03-15', 'Annual review'),
(36, 50000, 60000, 3, 3, 'RAISE', '2023-10-01', 'Performance');

-- Department transfers with raises
INSERT INTO salary_history (employee_id, old_amount, new_amount, old_department_id, new_department_id, change_type, change_date, reason) VALUES
(19, 48000, 72000, 2, 1, 'TRANSFER', '2024-01-10', 'Moved to Engineering'),
(20, 45000, 65000, 3, 1, 'TRANSFER', '2023-09-15', 'Career change to Engineering'),
(50, 55000, 70000, 4, 10, 'TRANSFER', '2024-02-20', 'Moved to Data Science'),
(60, 42000, 58000, 7, 1, 'TRANSFER', '2024-04-05', 'Technical role transition'),
(70, 48000, 55000, 9, 3, 'TRANSFER', '2023-11-01', 'Moved to Sales');

-- Lunch menus for each office
INSERT INTO lunch_menus (name, description, price, is_vegetarian, is_vegan, is_gluten_free, available_day, office_id) VALUES
-- Berlin office menus
('Schnitzel Classic', 'Breaded pork schnitzel with fries', 12.50, false, false, false, 1, 1),
('Veggie Bowl', 'Mixed vegetables with quinoa and tahini', 10.00, true, true, true, 1, 1),
('Currywurst', 'Classic Berlin currywurst with bread', 8.50, false, false, false, 2, 1),
('Mediterranean Salad', 'Fresh salad with feta and olives', 9.00, true, false, true, 2, 1),
('Pasta Carbonara', 'Creamy pasta with bacon', 11.00, false, false, false, 3, 1),
('Thai Green Curry', 'Coconut curry with vegetables', 10.50, true, true, true, 3, 1),
('Burger Day', 'Beef burger with all toppings', 13.00, false, false, false, 4, 1),
('Vegan Burger', 'Plant-based patty with avocado', 12.00, true, true, false, 4, 1),
('Fish Friday', 'Grilled salmon with rice', 14.00, false, false, true, 5, 1),
('Pizza Margherita', 'Classic tomato and mozzarella', 9.50, true, false, false, 5, 1),
-- Munich office menus
('Weisswurst', 'Traditional Bavarian sausage', 9.00, false, false, false, 1, 2),
('Spinach Lasagna', 'Vegetarian lasagna layers', 11.00, true, false, false, 2, 2),
('Schweinebraten', 'Roast pork with dumplings', 13.50, false, false, false, 3, 2),
('Falafel Plate', 'Crispy falafel with hummus', 9.50, true, true, true, 4, 2),
('Obatzda Brotzeit', 'Cheese spread with pretzels', 8.00, true, false, false, 5, 2),
-- Hamburg office menus
('Fischbroetchen', 'Fresh fish sandwich', 7.50, false, false, false, 1, 3),
('Labskaus', 'Traditional sailor dish', 10.00, false, false, true, 2, 3),
('Pannfisch', 'Pan-fried fish with potatoes', 12.00, false, false, true, 3, 3),
('Buddha Bowl', 'Healthy grain bowl', 10.50, true, true, true, 4, 3),
('Finkenwerder Scholle', 'Local plaice specialty', 14.50, false, false, true, 5, 3),
-- Vienna office menus
('Wiener Schnitzel', 'Classic veal schnitzel', 15.00, false, false, false, 1, 4),
('Tafelspitz', 'Boiled beef with sides', 16.00, false, false, true, 2, 4),
('Kaiserschmarrn', 'Sweet pancake dessert', 8.50, true, false, false, 3, 4),
('Gulasch', 'Hungarian beef stew', 12.50, false, false, true, 4, 4),
('Apfelstrudel', 'Apple pastry', 6.50, true, false, false, 5, 4),
-- Zurich office menus
('Zuercher Geschnetzeltes', 'Sliced veal in cream sauce', 18.00, false, false, true, 1, 5),
('Roesti', 'Swiss potato pancake', 10.00, true, false, true, 2, 5),
('Fondue', 'Cheese fondue with bread', 16.00, true, false, false, 3, 5),
('Raclette', 'Melted cheese with potatoes', 15.00, true, false, true, 4, 5),
('Birchermuesli', 'Swiss oat breakfast', 7.00, true, false, false, 5, 5);

-- Lunch preferences (random distribution over last 30 days)
DO $$
DECLARE
    emp_record RECORD;
    menu_record RECORD;
    pref_date DATE;
    days_back INTEGER;
BEGIN
    FOR emp_record IN SELECT id, department_id FROM employees WHERE is_active = true LOOP
        FOR days_back IN 0..30 LOOP
            pref_date := CURRENT_DATE - days_back;
            IF EXTRACT(DOW FROM pref_date) BETWEEN 1 AND 5 THEN
                FOR menu_record IN 
                    SELECT lm.id 
                    FROM lunch_menus lm
                    JOIN departments d ON d.office_id = lm.office_id
                    WHERE d.id = emp_record.department_id
                    AND lm.available_day = EXTRACT(DOW FROM pref_date)
                    ORDER BY random()
                    LIMIT 1
                LOOP
                    INSERT INTO lunch_preferences (employee_id, menu_id, preference_date)
                    VALUES (emp_record.id, menu_record.id, pref_date)
                    ON CONFLICT (employee_id, preference_date) DO NOTHING;
                END LOOP;
            END IF;
        END LOOP;
    END LOOP;
END $$;
