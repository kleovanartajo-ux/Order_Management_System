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
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `sku` varchar(100) NOT NULL,
  `name` varchar(255) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `category_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `sku` (`sku`)
) ENGINE=InnoDB AUTO_INCREMENT=109 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (3,'NES686','Nescafe Classic Coffee (50g)',85.00,NULL),(4,'BEA119','Bear Brand Powdered Milk (33g)',15.00,NULL),(5,'SAN845','San Miguel Purefoods Corned Beef (150g)',42.00,NULL),(6,'ARG90','Argentina Meat Loaf (150g)',28.00,NULL),(7,'CEN257','Century Tuna Flakes in Oil (155g)',38.00,NULL),(8,'MEG170','Mega Sardines in Tomato Sauce (155g)',24.00,NULL),(9,'DEL735','Del Monte Pineapple Juice (240ml)',28.00,NULL),(10,'COC771','Coca-Cola Original (1.5L)',75.00,NULL),(11,'PEP178','Pepsi Cola (1.5L)',70.00,NULL),(12,'ALA7','Alaska Evaporated Milk (370ml)',45.00,NULL),(13,'ALA781','Alaska Condensed Milk (300ml)',42.00,NULL),(14,'MAG105','Magnolia Chicken Hotdog (250g)',95.00,NULL),(15,'PUR92','Purefoods Tender Juicy Hotdog (1kg)',220.00,NULL),(16,'GAR556','Gardenia Classic White Bread',75.00,NULL),(17,'PAN306','Pandesal (10 pcs, bakery)',30.00,NULL),(18,'JAS80','Jasmine Rice (1kg)',55.00,NULL),(19,'SIN775','Sinandomeng Rice (1kg)',50.00,NULL),(20,'PAL554','Palmolive Shampoo Sachet',7.00,NULL),(21,'SAF457','Safeguard Soap (135g)',38.00,NULL),(22,'COL592','Colgate Toothpaste (100ml)',65.00,NULL),(23,'SUR831','Surf Powder Detergent (1kg)',120.00,NULL),(24,'DOW343','Downy Fabric Conditioner (180ml)',45.00,NULL),(25,'JOY942','Joy Dishwashing Liquid (200ml)',55.00,NULL),(26,'UFC669','UFC Banana Ketchup (320g)',32.00,NULL),(27,'DAT688','Datu Puti Soy Sauce (350ml)',30.00,NULL),(28,'DAT591','Datu Puti Vinegar (350ml)',28.00,NULL),(29,'SIL906','Silver Swan Soy Sauce (1L)',75.00,NULL),(30,'KNO229','Knorr Chicken Cube (10g x 6)',35.00,NULL),(31,'AJI875','Ajinomoto MSG (45g)',18.00,NULL),(32,'REB25','Rebisco Crackers (200g)',38.00,NULL),(33,'SKY901','SkyFlakes Crackers (250g)',42.00,NULL),(34,'PIA390','Piattos Cheese (85g)',38.00,NULL),(35,'NOV76','Nova Multigrain Snacks (78g)',35.00,NULL),(36,'OIS823','Oishi Prawn Crackers',20.00,NULL),(37,'CHI385','Chippy Barbecue (110g)',40.00,NULL),(38,'MIL836','Milo Chocolate Drink (22g sachet)',10.00,NULL),(39,'TAN303','Tang Orange Juice Powder (19g)',10.00,NULL),(40,'KOP83','Kopiko 3-in-1 Coffee (10 sachets)',95.00,NULL),(41,'ENE866','Energen Oat Cereal Drink (10 sachets)',85.00,NULL),(42,'YAK69','Yakult Probiotic Drink (5 bottles)',60.00,NULL),(43,'SEL942','Selecta Ice Cream (1L)',220.00,NULL),(44,'MAG36','Magnolia Fresh Milk (1L)',95.00,NULL),(45,'EGG302','Eggs (1 dozen)',90.00,NULL),(46,'SUG296','Sugar (1kg)',75.00,NULL),(47,'COO540','Cooking Oil (1L)',120.00,NULL),(48,'BUT848','Buttercup Margarine (225g)',55.00,NULL),(49,'EDE620','Eden Cheese (165g)',65.00,NULL),(50,'SPA213','Spam Classic (340g)',210.00,NULL),(51,'DEL96','Delimondo Corned Beef (380g)',180.00,NULL),(52,'','Lucky Me Pancit Canton Original (80g)',15.00,NULL);
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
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
