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
-- Table structure for table `customers`
--

DROP TABLE IF EXISTS `customers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `customers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=56 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `customers`
--

LOCK TABLES `customers` WRITE;
/*!40000 ALTER TABLE `customers` DISABLE KEYS */;
INSERT INTO `customers` VALUES (4,'Juan','Dela Cruz','juan.delacruz01@gmail.com','0917-345-1287'),(5,'Maria','Santos','maria.santos22@yahoo.com','0928-556-7743'),(6,'Jose','Reyes','jose.reyes88@gmail.com','0919-223-6675'),(7,'Ana','Lopez','ana.lopez14@outlook.com','0935-998-2341'),(8,'Carlo','Mendoza','carlo.mendoza07@gmail.com','0916-442-8890'),(9,'Liza','Ramos','liza.ramos55@yahoo.com','0927-661-1203'),(10,'Mark','Bautista','mark.bautista90@gmail.com','0918-734-5562'),(11,'Angelica','Cruz','angelica.cruz31@gmail.com','0933-445-7788'),(12,'Daniel','Garcia','daniel.garcia66@yahoo.com','0917-221-9034'),(13,'Joyce','Navarro','joyce.navarro19@gmail.com','0929-553-6677'),(14,'Kevin','Flores','kevin.flores82@gmail.com','0915-339-1120'),(15,'Patricia','Aquino','patricia.aquino27@yahoo.com','0936-777-9012'),(16,'Ronald','Castillo','ronald.castillo03@gmail.com','0918-882-4412'),(17,'Sheila','Torres','sheila.torres91@outlook.com','0927-664-2201'),(18,'Victor','Perez','victor.perez74@gmail.com','0919-110-3345'),(19,'Karen','Gutierrez','karen.gutierrez58@yahoo.com','0932-448-7781'),(20,'Alvin','Morales','alvin.morales12@gmail.com','0916-998-0012'),(21,'Diana','Herrera','diana.herrera39@gmail.com','0928-553-8822'),(22,'Edgar','Chavez','edgar.chavez46@yahoo.com','0917-665-9933'),(23,'Michelle','Vargas','michelle.vargas25@gmail.com','0935-774-2209'),(24,'Bryan','Dominguez','bryan.dominguez11@gmail.com','0918-909-4432'),(25,'Rochelle','Salazar','rochelle.salazar08@yahoo.com','0929-888-6641'),(26,'Patrick','Nunez','patrick.nunez77@gmail.com','0916-321-7788'),(27,'Nina','Padilla','nina.padilla60@gmail.com','0933-555-1002'),(28,'Jerome','Espinoza','jerome.espinoza15@yahoo.com','0919-432-8899'),(29,'Carla','Robles','carla.robles44@gmail.com','0927-221-7765'),(30,'Dennis','Valdez','dennis.valdez33@gmail.com','0917-789-6543'),(31,'Grace','Alvarado','grace.alvarado09@yahoo.com','0936-664-2210'),(32,'Leo','Serrano','leo.serrano70@gmail.com','0915-442-7780'),(33,'Ivy','Cabrera','ivy.cabrera18@gmail.com','0928-993-6655'),(34,'Oscar','Villanueva','oscar.villanueva52@yahoo.com','0918-111-2098'),(35,'Hannah','Mercado','hannah.mercado13@gmail.com','0935-444-7712'),(36,'Noel','Figueroa','noel.figueroa36@gmail.com','0916-887-5501'),(37,'Bianca','Soriano','bianca.soriano21@yahoo.com','0929-334-8810'),(38,'Ruben','Galvez','ruben.galvez63@gmail.com','0917-772-6654'),(39,'Trisha','Manalo','trisha.manalo17@gmail.com','0932-559-9931'),(40,'Gilbert','Palma','gilbert.palma80@yahoo.com','0919-998-7713'),(41,'Aira','Macapagal','aira.macapagal29@gmail.com','0927-441-2289'),(42,'Hector','Lim','hector.lim41@gmail.com','0915-223-9090'),(43,'Janine','Ong','janine.ong34@yahoo.com','0936-882-6644'),(44,'Paul','Tan','paul.tan10@gmail.com','0918-664-7782'),(45,'Vanessa','Chua','vanessa.chua57@yahoo.com','0928-110-5566'),(46,'Eric','Sy','eric.sy26@gmail.com','0916-333-2211'),(47,'Clarisse','Co','clarisse.co73@gmail.com','0935-667-8890'),(48,'Marvin','Go','marvin.go05@yahoo.com','0919-444-1122'),(49,'Denise','Uy','denise.uy62@gmail.com','0927-555-7789'),(50,'Lester','Dy','lester.dy48@gmail.com','0917-999-3344'),(51,'Camille','Ang','camille.ang23@yahoo.com','0933-221-5567'),(52,'Francis','Kho','francis.kho91@gmail.com','0915-888-6677'),(53,'Elaine','Yap','elaine.yap37@gmail.com','0929-777-2200');
/*!40000 ALTER TABLE `customers` ENABLE KEYS */;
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
