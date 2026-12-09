-- Seed SQL for Qadam — Multi-Studio Gym Booking System
-- Safe sample records for partner studios and scheduled workouts (no hardcoded credentials).

INSERT INTO studios (name, category, address, description)
VALUES
    ('Qadam Gym Almaty', 'Gym', 'Abay Ave 44, Almaty', 'Full-equipped strength & functional training club.'),
    ('Aura Yoga Space', 'Yoga', 'Baitursynov St 98, Almaty', 'Calm studio for Vinyasa, Hatha, and mobility sessions.'),
    ('Nomad CrossFit Box', 'CrossFit', 'Satpayev St 22, Almaty', 'High-intensity WOD programming and metabolic conditioning.'),
    ('Almaty Aqua Club', 'Swimming', 'Timiryazev St 42, Almaty', '25-meter heated indoor lanes and guided swim classes.')
ON CONFLICT DO NOTHING;

INSERT INTO workouts (studio_id, title, trainer, start_time, max_spots, booked_spots)
SELECT s.id, v.title, v.trainer, v.start_time, v.max_spots, v.booked_spots
FROM (
    VALUES
        ('Qadam Gym Almaty', 'Functional Strength', 'Arman B.', NOW() + INTERVAL '3 hours', 16, 5),
        ('Aura Yoga Space', 'Vinyasa Flow', 'Madina S.', NOW() + INTERVAL '5 hours', 12, 9),
        ('Nomad CrossFit Box', 'WOD Endurance', 'Timur K.', NOW() + INTERVAL '1 day 2 hours', 16, 15),
        ('Almaty Aqua Club', 'Morning Swim', 'Elena V.', NOW() + INTERVAL '1 day 4 hours', 10, 2)
) AS v(studio_name, title, trainer, start_time, max_spots, booked_spots)
JOIN studios s ON s.name = v.studio_name
ON CONFLICT DO NOTHING;
