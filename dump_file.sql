-- MySQL dump 10.13  Distrib 8.0.42, for Linux (x86_64)
--
-- Host: localhost    Database: sifaka_923129607
-- ------------------------------------------------------
-- Server version	8.0.42-0ubuntu0.24.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `sifaka_923129607`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `sifaka_923129607` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `sifaka_923129607`;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `bio` text,
  `pfp` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'fich@test.com','$2b$10$gvRewfMn2PL18wtREsiHNucDPX01iu5te/Zz9K.oEB8OWBbBTdYoW','i don\'t have a bio yet...','/imgs/default_rat.png'),(2,'test@gmail.com','$2b$10$BkFTYC.gT2YKAX3ucllVUOeAPQ8d1iGofU.ogo/.4LYdEZxIlnbHu','i don\'t have a bio yet...','/imgs/default_rat.png'),(3,'hi@gmail.com','$2b$10$OaSw4erzsscHhssC.t3CDOjv0yssKTJoux8x6M2HJA75JlrJpV3Qq','i don\'t have a bio yet...','/imgs/default_rat.png'),(4,'random@gmail.com','$2b$10$2qWYyvMdFH94GcZk6BYKbuslRfWzuNqVa4N7FnPaUV0W0ytLV193e','i don\'t have a bio yet...','/imgs/default_rat.png'),(5,'rosa@test.com','$2b$10$KLcKmSGkQavqce/tDuoNIO/Xbb3YaX0fx5kG40GQ9heF4UKo4Fq0O','i don\'t have a bio yet...','/imgs/default_rat.png'),(6,'test2@gmail.com','$2b$10$YAPlqcad3E7TwA8Z7sm63u7pC/xBZOYOycn9HTx2NyflwoJpFViLO','i don\'t have a bio yet...','/imgs/default_rat.png'),(7,'tsu@test','$2b$10$DOgVWIpzzYEGN.0kIW9n4uzhy6Cj/gvqjxyLKS.cdGtWA1I59Jylu','i don\'t have a bio yet...','/imgs/default_rat.png'),(8,'new@test.edu','$2b$10$VQeeHpGNVLX2X89b2h5gGur8E2MQxvWOBDb36KD2QgsEyvfzOqUAS','i don\'t have a bio yet...','/imgs/default_rat.png');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-05-06 23:31:35
