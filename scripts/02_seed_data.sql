-- Sample data for testing the pension management system

-- Insert admin user (password: admin123 - should be changed in production)
INSERT INTO users (email, password_hash, role) VALUES 
('admin@tesjilotepec.edu.mx', '$2a$10$rOzJqKCjGb8E9Z1Z9Z1Z9Oe9Z1Z9Z1Z9Z1Z9Z1Z9Z1Z9Z1Z9Z1Z9Z', 'admin');

-- Insert sample workers based on the images provided
INSERT INTO workers (numero, nombre, banco, cuenta, clabe) VALUES
('33', 'ANGEL SANABRIA', 'bbva dorada', '121212121212', '121212121212'),
('26', 'ISABEL CARRERAS', 'bancomer', '46545', '45665'),
('3', 'PEDRO LOPEZ', 'bancomer', '1a10', '1a16'),
('25', 'PEDRO LOPEZ GONZALEZ', 'BANCOMER', '123123', '111111'),
('48', 'PEDOR HANZ', 'bbva dorada', '', 'AZTECA');

-- Insert sample pensioners
INSERT INTO pensioners (nombre, worker_id) VALUES
('ANDREA RODRIGUEZ', (SELECT id FROM workers WHERE numero = '33')),
('LUCHA PEREZ', (SELECT id FROM workers WHERE numero = '26')),
('LUCHA PEREZ', (SELECT id FROM workers WHERE numero = '3')),
('ROSALIA GONZALES', (SELECT id FROM workers WHERE numero = '25')),
('LORENA LOPEZ', (SELECT id FROM workers WHERE numero = '48'));

-- Insert sample payment records
INSERT INTO payment_records (folio_number, worker_id, pensioner_id, fecha_pago, percepciones, importe_total, observaciones, status) VALUES
(
  '11',
  (SELECT id FROM workers WHERE numero = '33'),
  (SELECT id FROM pensioners WHERE nombre = 'ANDREA RODRIGUEZ' LIMIT 1),
  '2025-12-16',
  '[{"descripcion":"30% salario","importe":3000},{"descripcion":"aguinaldo","importe":50000}]',
  53000.00,
  'pago de fin de año',
  'completed'
);
