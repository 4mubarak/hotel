-- Queries for the hotel booking system

-- Hotels
-- Get all hotels in a specific city
SELECT * FROM public.hotels WHERE city = 'New York';

-- Get all hotels with a rating above 4.5
SELECT * FROM public.hotels WHERE rating > 4.5;

-- Get all hotels with a price per night less than $300
SELECT * FROM public.hotels WHERE price_per_night < 300;

-- Get the top 5 cheapest hotels
SELECT * FROM public.hotels ORDER BY price_per_night ASC LIMIT 5;

-- Get hotels that have "Free WiFi" as an amenity
SELECT * FROM public.hotels WHERE 'Free WiFi' = ANY(amenities);

-- Bookings
-- Get all bookings for a specific user
SELECT * FROM public.bookings WHERE user_id = 'your-user-id';

-- Get all upcoming bookings for a specific user
SELECT * FROM public.bookings WHERE user_id = 'your-user-id' AND check_in_date > NOW();

-- Get all bookings for a specific hotel
SELECT * FROM public.bookings WHERE hotel_id = 'your-hotel-id';

-- Get all bookings that are pending
SELECT * FROM public.bookings WHERE status = 'pending';

-- Calculate the total revenue from completed bookings
SELECT SUM(total_price) FROM public.bookings WHERE status = 'completed';

-- Reviews
-- Get all reviews for a specific hotel
SELECT * FROM public.reviews WHERE hotel_id = 'your-hotel-id';

-- Get the average rating for a specific hotel
SELECT AVG(rating) FROM public.reviews WHERE hotel_id = 'your-hotel-id';

-- Get all reviews from a specific user
SELECT * FROM public.reviews WHERE user_id = 'your-user-id';

-- Users/Profiles
-- Get the profile of a specific user
SELECT * FROM public.profiles WHERE id = 'your-user-id';

-- Get all favorite hotels for a specific user
SELECT h.*
FROM public.hotels h
JOIN public.favorites f ON h.id = f.hotel_id
WHERE f.user_id = 'your-user-id';

-- Admin
-- Get all admin users
SELECT * FROM public.admin_users;

-- Get all hotels managed by a specific admin
SELECT h.*
FROM public.hotels h
JOIN public.admin_users a ON h.id = a.hotel_id
WHERE a.id = 'your-admin-id';
