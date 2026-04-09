-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: order_managemnet_system
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `customer_id` int NOT NULL,
  `order_date` datetime DEFAULT CURRENT_TIMESTAMP,
  `status` enum('pending','processed','shipped','delivered','cancelled') DEFAULT 'pending',
  `total_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  PRIMARY KEY (`id`),
  KEY `customer_id` (`customer_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,4,'2026-04-04 19:44:38','delivered',216.00),(2,5,'2026-04-04 19:44:38','pending',149.00),(3,6,'2026-04-04 19:44:38','pending',335.00),(4,7,'2026-04-04 19:44:38','pending',112.00),(5,8,'2026-04-04 19:44:38','pending',150.00),(6,9,'2026-04-04 19:44:38','pending',40.00),(7,10,'2026-04-04 19:44:38','pending',422.00),(8,11,'2026-04-04 19:44:38','pending',110.00),(9,12,'2026-04-04 19:44:38','pending',630.00),(10,13,'2026-04-04 19:44:38','pending',351.00),(11,14,'2026-04-04 19:44:38','pending',190.00),(12,15,'2026-04-04 19:44:38','pending',196.00),(13,16,'2026-04-04 19:44:38','pending',225.00),(14,17,'2026-04-04 19:44:38','pending',150.00),(15,18,'2026-04-04 19:44:38','pending',302.00),(16,19,'2026-04-04 19:44:38','pending',151.00),(17,20,'2026-04-04 19:44:38','pending',301.00),(18,21,'2026-04-04 19:44:38','pending',2150.00),(19,22,'2026-04-04 19:44:39','pending',1035.00),(20,23,'2026-04-04 19:44:39','pending',100.00),(21,24,'2026-04-04 19:44:39','pending',480.00),(22,25,'2026-04-04 19:44:39','pending',360.00),(23,26,'2026-04-04 19:44:39','pending',317.00),(24,27,'2026-04-04 19:44:39','pending',1410.00),(25,28,'2026-04-04 19:44:39','pending',108.00);
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-09 12:00:48
