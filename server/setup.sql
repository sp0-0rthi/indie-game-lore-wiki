CREATE DATABASE IF NOT EXISTS game_wiki;
USE game_wiki;

CREATE TABLE IF NOT EXISTS entries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  game VARCHAR(100) NOT NULL,
  type ENUM('character', 'theory', 'location', 'lore') NOT NULL,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(100) DEFAULT 'Anonymous',
  votes INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Hollow Knight seed data
INSERT INTO entries (game, type, title, content, author, votes) VALUES
('Hollow Knight', 'character', 'The Knight', 'A mysterious small vessel who descends into Hallownest. Created by the Pale King as an attempt to contain the Radiance. Unlike the Hollow Knight, the Knight was discarded and cast away — but somehow survived.', 'Spoorthi', 14),
('Hollow Knight', 'character', 'Hornet', 'Daughter of the Pale King and the Vessel known as Herrah the Beast. Acts as a protector of Hallownest secrets. Her motivations are complex — she guides the Knight but also tests them at every turn.', 'Spoorthi', 11),
('Hollow Knight', 'theory', 'The Knight is not truly hollow', 'Evidence: the Knight reacts emotionally to Quirrel, mourns at graves, and chooses to spare some bosses. A truly hollow vessel would not make these decisions. The infection may be exploiting residual emotion the Pale King failed to remove.', 'loreseeker99', 22),
('Hollow Knight', 'lore', 'The Pale King and the Radiance', 'The Radiance was the original god of Hallownest, worshipped by the Moth Tribe. The Pale King arrived and replaced her worship with his own, causing her to be forgotten — but a forgotten god does not die. She persisted in dreams, corrupting those who remembered her.', 'Spoorthi', 18),
('Hollow Knight', 'location', 'The Abyss', 'Located far below Hallownest. The Pale King created vessels here from void — shadow creatures with no mind, no will, no emotion. Most died. The Knight and the Hollow Knight survived. The Shade that follows the Knight is a fragment of its own void nature.', 'voidwalker', 9),
('Hollow Knight', 'theory', 'Quirrel lost his memory intentionally', 'Quirrel mentions his memory feels "worn smooth". Monomon the Teacher, his mentor, may have deliberately dulled his memory before her own sealing — to protect him from the grief of watching Hallownest fall. His cheerful demeanor may be a gift, not a curse.', 'Spoorthi', 31),
('Celeste', 'character', 'Madeline and Badeline', 'Badeline is not a villain — she is a dissociated part of Madeline formed from self-doubt and self-hatred. The game''s message is that you cannot defeat or suppress this part of yourself. You have to accept and integrate it. Chapter 6 shows this literally.', 'Spoorthi', 19),
('Celeste', 'theory', 'The mountain is sentient', 'The Celestial Resort, the Mirror Temple, and the Core all seem to react to Madeline''s internal state. The mountain may be amplifying her emotions — the bird appearing at key moments suggests it is guiding rather than haunting her.', 'loreseeker99', 8);
