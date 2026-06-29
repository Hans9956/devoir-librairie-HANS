-- Base de données pour La Plume Numérique
-- À importer dans phpMyAdmin

CREATE DATABASE IF NOT EXISTS librairie CHARACTER SET utf8;
USE librairie;

CREATE TABLE livres (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(150) NOT NULL,
    auteur VARCHAR(100) NOT NULL,
    prix DECIMAL(6,2) NOT NULL,
    genre VARCHAR(50),
    image VARCHAR(255)
);

INSERT INTO livres (titre, auteur, prix, genre, image) VALUES
('Le Petit Prince', 'Antoine de Saint-Exupéry', 8.90, 'Conte', 'images/petit-prince.jpg'),
('1984', 'George Orwell', 9.50, 'Science-fiction', 'images/1984.jpg'),
('Le Mystère de la chambre jaune', 'Gaston Leroux', 7.20, 'Policier', 'images/chambre-jaune.jpg'),
('Astérix le Gaulois', 'Goscinny et Uderzo', 12.00, 'BD', 'images/asterix.jpg'),
('L''Étranger', 'Albert Camus', 8.10, 'Roman', 'images/etranger.jpg'),
('Harry Potter à l''école des sorciers', 'J.K. Rowling', 14.90, 'Fantasy', 'images/harry-potter.jpg'),
('Le Comte de Monte-Cristo', 'Alexandre Dumas', 11.50, 'Roman', 'images/monte-cristo.jpg'),
('Fahrenheit 451', 'Ray Bradbury', 9.80, 'Science-fiction', 'images/fahrenheit.jpg');
