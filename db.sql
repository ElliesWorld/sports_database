--This file is what I have in pgADMIN
-- Drop existing tables
DROP TABLE IF EXISTS scores;
DROP TABLE IF EXISTS games;
DROP TABLE IF EXISTS players;

-- Players table
CREATE TABLE players(
    id INTEGER PRIMARY KEY,
    name VARCHAR,
    join_date DATE
);

-- Games table
CREATE TABLE games(
    id INTEGER PRIMARY KEY,
    title VARCHAR,
    genre VARCHAR
);

-- Scores table
CREATE TABLE scores(
    id INTEGER PRIMARY KEY,
    player_id INTEGER,
    game_id INTEGER,
    FOREIGN KEY (player_id) REFERENCES players(id),
    FOREIGN KEY (game_id) REFERENCES games(id),
    score INTEGER,
    date_played DATE
);

-- Insert values to the tables
INSERT INTO players (id, name, join_date)
VALUES 
    (1, 'Ronaldo', '2022-12-10'),
    (2, 'Messi', '2024-01-20'),
    (3, 'Zlatan', '2025-09-05'),
    (4, 'Ljungström', '2020-03-21'),
    (5, 'Jordan', '2020-01-01'),
    (6, 'Ali', '1996-10-05');

INSERT INTO games (id, title, genre)
VALUES 
    (1, 'Premier League', 'Football'),
    (2, 'Champions League', 'Football'),
    (3, 'World Cup', 'Football'),
    (4, 'NBA', 'Basketball'),
    (5, 'WBA', 'Boxing');

INSERT INTO scores (id, player_id, game_id, score, date_played)
VALUES 
    (1, 1, 1, 5, '2025-09-10'),   -- Ronaldo scored 5 goals
    (2, 1, 2, 3, '2025-09-11'),   -- Ronaldo scored 3 goals
    (3, 2, 1, 1, '2025-09-12'),   -- Messi scored 1 goal
    (4, 2, 2, 2, '2025-09-13'),   -- Messi scored 2 goals
    (5, 3, 3, 8, '2025-09-14'),   -- Zlatan scored 8 goals
    (6, 3, 1, 10, '2025-09-15'),  -- Zlatan scored 10 goals
    (7, 5, 4, 25, '2025-09-16'),  -- Jordan scored 25 points
    (8, 6, 5, 12, '2025-09-17');  -- Ali scored 12 rounds
	
---------------------------------------------------------

-- List All Players and Their Scores 
-- INNER JOIN: player’s name, game title, and score

SELECT players.name, games.title, scores.score
FROM scores
INNER JOIN players ON scores.player_id = players.id
INNER JOIN games ON scores.game_id = games.id;

---------------------------------------------------------

-- Find High Scorers 
-- Use GROUP BY and ORDER BY to find the top 3 players with 
-- the highest total scores across all games. 

SELECT players.name, SUM(scores.score) AS total_goals
FROM scores
INNER JOIN players ON scores.player_id = players.id
GROUP BY players.name
ORDER BY total_goals DESC
Limit 3;

---------------------------------------------------------

-- Players Who Didn’t Play Any Games 
-- Use a LEFT OUTER JOIN  
-- to list all players who haven’t played any games yet.
SELECT players.name
FROM players
LEFT OUTER JOIN scores ON players.id = scores.player_id
WHERE scores.date_played IS NULL;

---------------------------------------------------------


-- Find Popular Game Genres
-- Use GROUP BY and COUNT() to find out which 
-- game genre is the most popular among players. 

SELECT games.genre, COUNT(games.id) AS popular_sport
FROM games
GROUP BY games.genre 
ORDER BY popular_sport DESC
LIMIT 1;

---------------------------------------------------------

-- Recently Joined Players
-- Write a query to find all players who joined in the last 30 days. 
-- Use the WHERE clause to filter by the `join_date`. 

SELECT players.name
FROM players
WHERE join_date >= (CURRENT_DATE - 30);

--------------------------------------------------------

-- Players' Favorite Games 
-- Use JOIN and GROUP BY to find out which game each player has played the most times.
-- Show the player’s name and the game title. 

SELECT players.name, games.title, COUNT(scores.date_played) AS times_played
FROM scores
INNER JOIN players ON scores.player_id = players.id
INNER JOIN games ON scores.game_id = games.id
GROUP BY players.name, games.title
ORDER BY players.name, times_played DESC;