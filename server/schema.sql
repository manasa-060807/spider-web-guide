-- SPIDER WEB GUIDE — MySQL schema

CREATE DATABASE IF NOT EXISTS spider_web_guide;
USE spider_web_guide;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  department VARCHAR(80) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS strands (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(40) NOT NULL UNIQUE,
  name VARCHAR(60) NOT NULL,
  tagline VARCHAR(120),
  color_hex VARCHAR(7),
  mentor_name VARCHAR(40)
);

CREATE TABLE IF NOT EXISTS user_strands (
  user_id INT NOT NULL,
  strand_id INT NOT NULL,
  followed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, strand_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (strand_id) REFERENCES strands(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(10) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  location VARCHAR(80)
);

CREATE TABLE IF NOT EXISTS faculty (
  id INT AUTO_INCREMENT PRIMARY KEY,
  department_id INT,
  name VARCHAR(80) NOT NULL,
  role VARCHAR(80),
  qualification VARCHAR(160),
  email VARCHAR(160),
  phone VARCHAR(30),
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS fee_payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  fee_type ENUM('day_scholar','hosteller') NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  paid_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

INSERT INTO strands (slug, name, tagline, color_hex, mentor_name) VALUES
 ('technology','Technology','Build & break things','#00e5ff','ARIA'),
 ('leadership','Leadership','Lead the room','#ffd166','ORION'),
 ('research','Research','Ask the next question','#00ffa3','NOVA'),
 ('creativity','Creativity','Make something new','#ff2ec4','MUSE'),
 ('entrepreneurship','Entrepreneurship','Build ventures','#ff6b35','FORGE'),
 ('sports','Sports','Compete & train','#ff3355','BLITZ')
ON DUPLICATE KEY UPDATE name=VALUES(name);
