-- Studios + workouts for Qadam (PostgreSQL). Idempotent; no credentials.
-- Users are created by seed/seed_data.py (passwords are hashed there).
INSERT INTO studios (name, category, address, description)
SELECT v.* FROM (VALUES
  ('Qadam Gym Almaty','Gym','Abay Ave 44, Almaty','Full-equipped strength & functional training club.'),
  ('Aura Yoga Space','Yoga','Baitursynov St 98, Almaty','Calm studio for Vinyasa, Hatha and mobility.'),
  ('Nomad CrossFit Box','CrossFit','Satpayev St 22, Almaty','High-intensity WOD and conditioning.'),
  ('Almaty Aqua Club','Swimming','Timiryazev St 42, Almaty','25 m heated indoor lanes and swim classes.')
) AS v(name,category,address,description)
WHERE NOT EXISTS (SELECT 1 FROM studios s WHERE s.name = v.name);

INSERT INTO workouts (studio_id, title, trainer_name, start_time, duration_minutes, max_spots, booked_spots)
SELECT s.id, v.title, v.trainer_name, v.start_time, 60, v.max_spots, v.booked_spots
FROM (VALUES
  ('Qadam Gym Almaty','Functional Strength','Arman B.', NOW() + INTERVAL '3 hours', 16, 5),
  ('Aura Yoga Space','Vinyasa Flow','Madina S.', NOW() + INTERVAL '5 hours', 12, 9),
  ('Nomad CrossFit Box','WOD Endurance','Timur K.', NOW() + INTERVAL '1 day 2 hours', 16, 15),
  ('Almaty Aqua Club','Morning Swim','Elena V.', NOW() + INTERVAL '1 day 4 hours', 10, 2)
) AS v(studio_name,title,trainer_name,start_time,max_spots,booked_spots)
JOIN studios s ON s.name = v.studio_name
WHERE NOT EXISTS (SELECT 1 FROM workouts w WHERE w.studio_id = s.id AND w.title = v.title);
