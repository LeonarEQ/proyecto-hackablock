CREATE DATABASE IF NOT EXISTS hackablock CHARACTER SET utf8 COLLATE utf8_general_ci;
CREATE USER IF NOT EXISTS 'admin_hackablock'@'localhost' IDENTIFIED BY '12345';
GRANT ALL PRIVILEGES ON hackablock.* TO 'admin_hackablock'@'localhost';
FLUSH PRIVILEGES;
USE hackablock;

DROP TABLE IF EXISTS `cursos`;
CREATE TABLE `cursos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `titulo` varchar(45) DEFAULT NULL,
  `duracion` int(11) DEFAULT NULL,
  `precio` int(11) DEFAULT NULL,
  `parrafo_1` varchar(200) DEFAULT NULL,
  `parrafo_2` varchar(200) DEFAULT NULL,
  `imagen` varchar(45) DEFAULT NULL,
  `id_tutor` int(11) DEFAULT NULL,
  `valoracion` int(11) DEFAULT NULL,
  `nivel` varchar(10) DEFAULT NULL,
  `fecha_creacion` date DEFAULT NULL,
  `n_visitas` int(11) DEFAULT NULL,
  `categoria_blockchain` int(10) unsigned DEFAULT NULL,
  `categoria_bitcoin` int(10) unsigned DEFAULT NULL,
  `categoria_crypto` int(10) unsigned DEFAULT NULL,
  `categoria_ethereum` int(10) unsigned DEFAULT NULL,
  `categoria_hyperledger` int(10) unsigned DEFAULT NULL,
  `image` varchar(45) DEFAULT NULL,
  `tutor` varchar(45) DEFAULT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `comentario` varchar(255) DEFAULT NULL,
  `valor` varchar(45) DEFAULT NULL,
  `categoria` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_UNIQUE` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8;

DROP TABLE IF EXISTS `usuarios`;
CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(45) DEFAULT NULL,
  `apellido` varchar(45) DEFAULT NULL,
  `email` varchar(45) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `foto` varchar(45) DEFAULT NULL,
  `biografia` varchar(500) DEFAULT NULL,
  `sitio_web` varchar(100) DEFAULT NULL,
  `twitter` varchar(100) DEFAULT NULL,
  `facebok` varchar(100) DEFAULT NULL,
  `linkedin` varchar(100) DEFAULT NULL,
  `youtube` varchar(100) DEFAULT NULL,
  `avatar` varchar(100) DEFAULT NULL,
  `pais` varchar(45) DEFAULT NULL,
  `tutor` int(11) DEFAULT NULL,
  `admin` int(11) DEFAULT NULL,
  `direccion` varchar(45) DEFAULT NULL,
  `titulo` varchar(45) DEFAULT NULL,
  `telefono` varchar(9) DEFAULT NULL,
  `precio` int(11) DEFAULT NULL,
  `valoracion` int(11) DEFAULT NULL,
  `paypal` varchar(30) DEFAULT NULL,
  `categoria_blockchain` int(11) DEFAULT NULL,
  `categoria_bitcoin` int(11) DEFAULT NULL,
  `categoria_cripto` int(11) DEFAULT NULL,
  `categoria_ethereum` int(11) DEFAULT NULL,
  `categoria_hyperledger` int(11) DEFAULT NULL,
  `role` varchar(50) DEFAULT 'student',
  `imagen` varchar(45) DEFAULT NULL,
  `fecha_nacimiento` date DEFAULT NULL,
  `ciudad` varchar(45) DEFAULT NULL,
  `provincia` varchar(45) DEFAULT NULL,
  `codigo_postal` int(11) DEFAULT NULL,
  `profesion` varchar(45) DEFAULT NULL,
  `masterado` varchar(45) DEFAULT NULL,
  `doctorado` varchar(45) DEFAULT NULL,
  `categoria` varchar(45) DEFAULT NULL,
  `clases` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_UNIQUE` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=68 DEFAULT CHARSET=utf8;


INSERT INTO `cursos` VALUES 
(1,'Introducción a Blockchain.',180,32,'Blockchain1','Blockchain2','introducion-a-blockchain.jpeg',1,3,'Básico','2021-05-03',62,1,NULL,NULL,NULL,NULL,NULL,'Juan Perez','juan-perez.png','45','gratis','blockchain'),
(2,'Fundamentos del Blockchain.',200,19,'Bitcoin1','Bitcoin2','fundamentos-del-blockchain.jpeg',2,5,'Intermedio','2021-05-06',45,1,NULL,NULL,NULL,NULL,NULL,'Cristian Anastacio','cristian-anastacio.jpeg','39','gratis','blockchain'),
(3,'Historia del Blockchain.',220,40,'Cripto1','Cripto2','historia-del-blockchain.jpeg',3,2,'Avanzado','2021-05-09',36,1,NULL,NULL,NULL,NULL,NULL,'Esteban Ortega','esteban-ortega.jpeg','26','pago','blockchain'),
(4,'Criptomonedas, crypto',132,36,'0',NULL,'criptomonedas-dogcoin.jpeg',4,5,'Básico','2020-03-18',265,NULL,1,1,1,1,NULL,'Miguel Isaías','miguel-isaias.jpeg','12','pago','bitcoin'),
(5,'Blockchain Estrategias',45,38,NULL,NULL,'blockchain-10.jpg',5,3,'Básico','2020-03-14',67,1,NULL,NULL,1,NULL,NULL,'Melissa Brown','melissa-brown.jpg','26','gratis','blockchain'),
(6,'Invierte en Hyperledger',NULL,62,'0',NULL,'invierte-en-hyperledger.jpeg',6,4,'Intermedio','2020-02-25',85,NULL,NULL,NULL,NULL,1,NULL,'Jhonny Lee','jhonny-lee.jpeg','21','pago','hyperledger'),
(7,'Ethereum y Escalabilidad',NULL,47,'0',NULL,'ethereum-y-escalabilidad.jpeg',7,4,NULL,'2020-12-18',30,1,NULL,NULL,1,NULL,NULL,'Elizabeth Merino','elizabeth-merino.jpeg','52','pago','ethereum'),
(8,'Dogcoin, fake o realidad?',123,67,NULL,NULL,'dogcoin.jpg',4,4,'Básico','2021-08-07',121,NULL,1,1,NULL,1,NULL,'Miguel Isaías','miguel-isaias.jpeg','5','gratis','crypto'),
(9,'NFT, ¿Qué es?',32,43,NULL,NULL,'nft.jpg',9,5,'Avanzado','2020-09-08',138,1,NULL,NULL,1,NULL,NULL,'Issac Calderon','issac-calderon.jpg','95','pago','blockchain');


INSERT INTO `usuarios` VALUES 
(1,'Ana María','Costas','ana@gmail.com','$2a$10$DUDs/xjj7GuP4AzgxQb.0epjZHf1APqZipHdTMJER9Pz0qe.i11BO','ana-maria-costas.jpeg','The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.  but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful.',NULL,NULL,NULL,NULL,NULL,'anamariaavatar.jpg','España',1,NULL,NULL,NULL,NULL,25,4,NULL,NULL,NULL,NULL,NULL,NULL,'tutor',NULL,NULL,'Madrid',NULL,NULL,'Experta en Blockchain',NULL,NULL,'Blockchain','22'),
(2,'Arthuro','Vidal','arthuro@yahoo.es','$2a$10$VP/nMb9ramtlsQvoASjr9OalB3FCf3ig1ezXDePuJLySQ5vq29m5a','arthuro-vidal.jpeg','If you are going to use a passage of Lorem Ipsum, you need to be sure there isn''t anything embarrassing hidden in the middle of text. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.',NULL,NULL,NULL,NULL,NULL,'avatardefault.png','Ecuador',1,NULL,NULL,NULL,NULL,48,5,NULL,NULL,NULL,NULL,NULL,NULL,'tutor',NULL,NULL,'Bilbao',NULL,NULL,'Inversor en Criptomonedas',NULL,NULL,'Crypto','31'),
(3,'Balani','Mouldad','balani@hotmail.com','$2a$10$k8y8BtAE0uVXfNWB6S18Lu8UHfLv7LoqYoeFx4cbTsR0LAea07tLi','balani-mouldad.jpg',' It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.',NULL,NULL,NULL,NULL,NULL,'avatardefault.png','Venezuela',1,NULL,NULL,NULL,NULL,55,3,NULL,NULL,NULL,NULL,NULL,NULL,'tutor',NULL,NULL,'Valencia',NULL,NULL,'Analista Big Data',NULL,NULL,'Ethereum','34'),
(4,'Ernesto','Pomo','ernesto@gmail.com','$2a$10$XLnfxR6USvH8YhIJDL4x9OOcsI0fdd67lWGEMrbpo5fWv1YVFwATC','ernesto-pomo.jpeg','Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like). Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.',NULL,NULL,NULL,NULL,NULL,'avatardefault.png','USA',1,NULL,NULL,NULL,NULL,29,5,NULL,NULL,NULL,NULL,NULL,NULL,'tutor',NULL,NULL,'Vigo',NULL,NULL,'Agile Coach',NULL,NULL,'Bitcoin','12');
