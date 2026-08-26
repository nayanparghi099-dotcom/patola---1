-- =========================================================
-- NAYAN PATOLA ART - DATABASE SCHEMA FOR PHPMYADMIN (MYSQL)
-- Database Name: the_patola_art
-- =========================================================

CREATE DATABASE IF NOT EXISTS `the_patola_art` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `the_patola_art`;

-- ---------------------------------------------------------
-- Table 1: `users` (User Login & Registration Log)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(20) NOT NULL UNIQUE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- Table 2: `products` (E-Commerce Product Catalog)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS `products` (
  `id` VARCHAR(50) PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `price` DECIMAL(10, 2) NOT NULL,
  `original_price` DECIMAL(10, 2) NOT NULL,
  `rating` DECIMAL(3, 1) DEFAULT 4.8,
  `reviews_count` INT DEFAULT 0,
  `image` VARCHAR(255) NOT NULL,
  `tag` VARCHAR(50),
  `discount` VARCHAR(50),
  `fabric` VARCHAR(100),
  `weave` VARCHAR(100),
  `length` VARCHAR(100),
  `craft_time` VARCHAR(100),
  `origin` VARCHAR(100),
  `care` VARCHAR(100),
  `description` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- Table 3: `orders` (Cart Orders & Checkout Logs)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS `orders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` VARCHAR(50) NOT NULL UNIQUE,
  `user_name` VARCHAR(100) NOT NULL,
  `user_phone` VARCHAR(20) NOT NULL,
  `user_email` VARCHAR(150) DEFAULT '',
  `items` TEXT NOT NULL,
  `total_price` DECIMAL(12, 2) NOT NULL,
  `payment_method` VARCHAR(50) NOT NULL,
  `address` TEXT NOT NULL,
  `status` VARCHAR(50) DEFAULT 'Completed',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- Table 4: `reviews` (Customer Ratings & Reviews)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS `reviews` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `product_id` VARCHAR(50) NOT NULL,
  `user_name` VARCHAR(100) NOT NULL,
  `rating` INT NOT NULL,
  `comment` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- SEED INITIAL PRODUCTS DATA (7 Active Authentic Patola Sarees)
-- ---------------------------------------------------------
INSERT IGNORE INTO `products` (`id`, `name`, `category`, `price`, `original_price`, `rating`, `reviews_count`, `image`, `tag`, `discount`, `fabric`, `weave`, `length`, `craft_time`, `origin`, `care`, `description`) VALUES
('patola-01', 'Terracotta Orange & Wine Floral Patan Double Ikat Patola Saree', 'Double Ikat', 36500.00, 45000.00, 4.9, 142, 'images/patola_1.png', 'Best Seller', '19% OFF', '100% Pure Mulberry Silk', 'Traditional Double Ikat (Patan Heritage)', '5.5 Meters Saree + 0.8 Meter Running Blouse Piece', '5 Months Handweaving', 'Malod, Surendranagar / Patan, Gujarat', 'Dry Clean Only', 'Stunning terracotta orange Patan Double Ikat Patola saree modeled in traditional heritage architectural setting, embellished with intricate geometric floral grid borders and wine red pallu.'),
('patola-02', 'Emerald Green & Gold Zari Elephant Gajraj Rajkot Silk Patola', 'Single Ikat', 28500.00, 35000.00, 4.8, 98, 'images/patola_2.png', 'Trending', '18% OFF', 'Pure Rajkot Silk & Gold Zari', 'Single Ikat Geometric Weave', '5.5 Meters + Blouse', '2.5 Months Handweaving', 'Malod, Surendranagar, Gujarat', 'Dry Clean Only', 'Royal emerald green silk Patola saree featuring traditional Gajraj (Elephant) motifs, contrast crimson border, and gold zari highlights.'),
('patola-03', 'Royal Blue & Crimson Red Heritage Double Ikat Silk Saree', 'Double Ikat', 49500.00, 60000.00, 4.9, 86, 'images/patola_3.png', 'Exclusive Royal', '17% OFF', 'Pure Mulberry Silk with Pearl Motifs', 'Authentic Double Ikat (Warp & Weft Dyed)', '6.3 Meters (With Blouse)', '6 Months Master Weaver Craft', 'Malod, Surendranagar, Gujarat', 'Dry Clean Only', 'Breathtaking royal blue double ikat Patola saree modeled in rich heritage decor, with traditional parrot-elephant lattice weaves and classic Gujarati pink fringe border.'),
('patola-04', 'Deep Indigo & Maroon Swan Motif Handloom Patola Saree', 'Double Ikat', 42000.00, 51000.00, 5.0, 115, 'images/patola_4.png', 'Artisan Choice', '17% OFF', '100% Certified Mulberry Silk', 'Precision Double Ikat Weave', '5.5 Meters + 0.8 Meter Blouse', '4 Months Handloom', 'Malod, Surendranagar, Gujarat', 'Dry Clean Only', 'Heritage deep indigo blue Patola saree woven with Hamsa (Swan) & Gajraj motifs, contrast red gold zari border, and pure mulberry silk texture.'),
('patola-05', 'Crimson Red & Gold Zari Royal Bridal Pure Silk Patola Saree', 'Silk Sarees', 45000.00, 54000.00, 4.7, 73, 'images/patola_5.png', 'Bridal Choice', '16% OFF', 'Pure Silk Handloom & Gold Brocade', 'Rajkot Double Ikat', '5.5 Meters + Blouse', '5 Months Handloom', 'Surendranagar Craft Village, Gujarat', 'Dry Clean Only', 'Opulent crimson red silk Patola saree modeled in heritage court, with gold zari pallu, elephant weave borders, and traditional Gujarati wedding heritage design.'),
('patola-06', 'Off-White & Maroon Silk Patola Saree with Zari Border', 'Single Ikat', 32500.00, 40000.00, 4.9, 104, 'images/patola_6.png', 'New Arrival', '18% OFF', '100% Pure Mulberry Silk', 'Rajkot Single Ikat Weave', '5.5 Meters Saree + Running Blouse', '3.5 Months Handloom', 'Dhar Street, Malod, Surendranagar', 'Dry Clean Only', 'Elegant off-white and deep maroon silk Patola saree modeled in traditional courtyard, adorned with intricate geometric border weaving and gold zari accents.'),
('patola-07', 'Royal Blue & Crimson Red Temple Courtyard Heritage Patola', 'Double Ikat', 46000.00, 56000.00, 4.8, 82, 'images/patola_7.png', 'Masterpiece', '17% OFF', 'Pure Mulberry Silk', 'Patan Heritage Double Ikat', '6.0 Meters (With Blouse)', '5 Months Master Weaver Craft', 'Malod, Surendranagar, Gujarat', 'Dry Clean Only', 'Breathtaking royal blue double ikat Patola saree featuring traditional elephant pallu grid, vibrant crimson borders, modeled in historic temple backdrop.');

-- ---------------------------------------------------------
-- SEED INITIAL REVIEWS DATA
-- ---------------------------------------------------------
INSERT IGNORE INTO `reviews` (`id`, `product_id`, `user_name`, `rating`, `comment`) VALUES
(1, 'patola-01', 'Priya Patel', 5, 'Stunning pure mulberry silk Patola. The colors are extremely vibrant and the weaving is so clean. I received many compliments at my family function!'),
(2, 'patola-01', 'Meera Shah', 5, 'Exquisite craftsmanship! The geometric accuracy of this double ikat design is phenomenal. Woven with true skill and tradition.'),
(3, 'patola-02', 'Sneha Nair', 5, 'Traditional parrot (popat) and elephant (hathi) designs look absolutely heritage and classic. Best direct artisan purchase.'),
(4, 'patola-03', 'Ananya Sharma', 5, 'Worth every rupee! Beautiful silk texture, rich royal pink color, and flawless zari border.'),
(5, 'patola-04', 'Kavita Joshi', 5, 'Pure authentic Patola from NAYAN PATOLA ART. The delivery was fast and the quality is outstanding!'),
(6, 'patola-06', 'Dhara Vora', 5, 'The wine red color looks even better in real life. Pure silk quality is guaranteed.');
