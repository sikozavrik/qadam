-- Run once in pgAdmin on an EXISTING database (create_all does not alter existing tables).
-- 1) check that data is clean:
--    SELECT * FROM workouts WHERE booked_spots < 0 OR booked_spots > max_spots;
--    SELECT user_id, workout_id, count(*) FROM bookings WHERE status IN ('confirmed','visited') GROUP BY 1,2 HAVING count(*) > 1;
ALTER TABLE workouts ADD CONSTRAINT workouts_spots_check CHECK (booked_spots >= 0 AND booked_spots <= max_spots);
CREATE UNIQUE INDEX IF NOT EXISTS uq_active_booking ON bookings (user_id, workout_id) WHERE status IN ('confirmed','visited');
