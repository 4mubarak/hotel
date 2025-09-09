-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create custom types
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'cancelled', 'completed');

-- Create profiles table (extends auth.users)
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    first_name TEXT,
    last_name TEXT,
    phone TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create hotels table
CREATE TABLE public.hotels (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    country TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    website TEXT,
    image_url TEXT NOT NULL,
    images TEXT[] DEFAULT '{}',
    amenities TEXT[] DEFAULT '{}',
    rating DECIMAL(2,1) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
    price_per_night DECIMAL(10,2) NOT NULL CHECK (price_per_night > 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create bookings table
CREATE TABLE public.bookings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE NOT NULL,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL CHECK (check_out_date > check_in_date),
    guests INTEGER NOT NULL CHECK (guests > 0 AND guests <= 10),
    total_price DECIMAL(10,2) NOT NULL CHECK (total_price > 0),
    status booking_status DEFAULT 'pending',
    guest_name TEXT NOT NULL,
    guest_email TEXT NOT NULL,
    guest_phone TEXT NOT NULL,
    special_requests TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create reviews table
CREATE TABLE public.reviews (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE NOT NULL,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE SET NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title TEXT NOT NULL,
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    UNIQUE(user_id, hotel_id, booking_id)
);

-- Create favorites table
CREATE TABLE public.favorites (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    UNIQUE(user_id, hotel_id)
);

-- Create admin_users table for hotel management
CREATE TABLE public.admin_users (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    role TEXT DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
    hotel_id UUID REFERENCES public.hotels(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create indexes for better performance
CREATE INDEX profiles_id_idx ON public.profiles(id);
CREATE INDEX hotels_city_idx ON public.hotels(city);
CREATE INDEX hotels_rating_idx ON public.hotels(rating);
CREATE INDEX hotels_price_idx ON public.hotels(price_per_night);
CREATE INDEX bookings_user_id_idx ON public.bookings(user_id);
CREATE INDEX bookings_hotel_id_idx ON public.bookings(hotel_id);
CREATE INDEX bookings_status_idx ON public.bookings(status);
CREATE INDEX bookings_dates_idx ON public.bookings(check_in_date, check_out_date);
CREATE INDEX reviews_hotel_id_idx ON public.reviews(hotel_id);
CREATE INDEX reviews_rating_idx ON public.reviews(rating);
CREATE INDEX favorites_user_id_idx ON public.favorites(user_id);

-- Create functions for updating timestamps
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at columns
CREATE TRIGGER handle_updated_at_profiles
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at_hotels
    BEFORE UPDATE ON public.hotels
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at_bookings
    BEFORE UPDATE ON public.bookings
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at_reviews
    BEFORE UPDATE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at_admin_users
    BEFORE UPDATE ON public.admin_users
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Function to automatically create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, first_name, last_name)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'last_name', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update hotel rating based on reviews
CREATE OR REPLACE FUNCTION public.update_hotel_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.hotels
    SET rating = (
        SELECT ROUND(AVG(rating::DECIMAL), 1)
        FROM public.reviews
        WHERE hotel_id = COALESCE(NEW.hotel_id, OLD.hotel_id)
    )
    WHERE id = COALESCE(NEW.hotel_id, OLD.hotel_id);

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Trigger to update hotel rating when reviews are added/updated/deleted
CREATE TRIGGER update_hotel_rating_on_review
    AFTER INSERT OR UPDATE OR DELETE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION public.update_hotel_rating();

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hotels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Hotels policies (public read access)
CREATE POLICY "Anyone can view hotels" ON public.hotels
    FOR SELECT USING (true);

CREATE POLICY "Only admins can manage hotels" ON public.hotels
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.admin_users
            WHERE id = auth.uid()
        )
    );

-- Bookings policies
CREATE POLICY "Users can view own bookings" ON public.bookings
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings" ON public.bookings
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pending bookings" ON public.bookings
    FOR UPDATE USING (auth.uid() = user_id AND status = 'pending');

CREATE POLICY "Admins can view all bookings" ON public.bookings
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.admin_users
            WHERE id = auth.uid()
        )
    );

CREATE POLICY "Admins can update bookings" ON public.bookings
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.admin_users
            WHERE id = auth.uid()
        )
    );

-- Reviews policies
CREATE POLICY "Anyone can view reviews" ON public.reviews
    FOR SELECT USING (true);

CREATE POLICY "Users can create reviews for their bookings" ON public.reviews
    FOR INSERT WITH CHECK (
        auth.uid() = user_id AND
        EXISTS (
            SELECT 1 FROM public.bookings
            WHERE id = booking_id AND user_id = auth.uid() AND status = 'completed'
        )
    );

CREATE POLICY "Users can update own reviews" ON public.reviews
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews" ON public.reviews
    FOR DELETE USING (auth.uid() = user_id);

-- Favorites policies
CREATE POLICY "Users can view own favorites" ON public.favorites
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own favorites" ON public.favorites
    FOR ALL USING (auth.uid() = user_id);

-- Admin users policies
CREATE POLICY "Only super admins can manage admin users" ON public.admin_users
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.admin_users
            WHERE id = auth.uid() AND role = 'super_admin'
        )
    );

-- Insert sample data
INSERT INTO public.hotels (name, description, address, city, country, phone, email, website, image_url, images, amenities, rating, price_per_night) VALUES
(
    'Grand Plaza Hotel',
    'Experience luxury in the heart of the city with stunning views and world-class amenities. Our hotel offers an unparalleled combination of elegance, comfort, and convenience.',
    '123 Fifth Avenue',
    'New York',
    'United States',
    '+1 (555) 123-4567',
    'info@grandplaza.com',
    'https://grandplaza.com',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
    ARRAY[
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop'
    ],
    ARRAY['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Gym', 'Valet Parking', '24/7 Room Service', 'Business Center'],
    4.8,
    299.00
),
(
    'Ocean View Resort',
    'Beachfront resort with pristine white sand beaches and crystal clear waters. Perfect for a relaxing getaway with family or friends.',
    '456 Ocean Drive',
    'Miami Beach',
    'United States',
    '+1 (555) 987-6543',
    'info@oceanviewresort.com',
    'https://oceanviewresort.com',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
    ARRAY[
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop'
    ],
    ARRAY['Ocean View', 'Private Beach', 'Pool Bar', 'Water Sports', 'Spa', 'Free WiFi', 'Restaurant'],
    4.9,
    399.00
),
(
    'Mountain Lodge',
    'Cozy mountain retreat with breathtaking alpine views and outdoor adventures. Perfect for nature lovers and adventure seekers.',
    '789 Mountain Road',
    'Aspen',
    'United States',
    '+1 (555) 456-7890',
    'info@mountainlodge.com',
    'https://mountainlodge.com',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop',
    ARRAY[
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop'
    ],
    ARRAY['Mountain View', 'Ski Access', 'Fireplace', 'Hot Tub', 'Restaurant', 'Free WiFi', 'Hiking Trails'],
    4.7,
    459.00
),
(
    'City Center Hotel',
    'Modern hotel in the business district with easy access to shopping and dining. Ideal for business travelers and city explorers.',
    '321 Business Blvd',
    'San Francisco',
    'United States',
    '+1 (555) 321-0987',
    'info@citycenterhotel.com',
    'https://citycenterhotel.com',
    'https://images.unsplash.com/photo-1587985064135-0366536eab42?w=800&h=600&fit=crop',
    ARRAY[
        'https://images.unsplash.com/photo-1587985064135-0366536eab42?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&h=600&fit=crop'
    ],
    ARRAY['Free WiFi', 'Business Center', 'Gym', 'Conference Rooms', 'Restaurant', 'Valet Parking'],
    4.5,
    229.00
),
(
    'Boutique Garden Hotel',
    'Intimate boutique hotel surrounded by lush gardens and tranquil courtyards. A peaceful oasis in the heart of the historic district.',
    '654 Garden Lane',
    'Charleston',
    'United States',
    '+1 (555) 654-3210',
    'info@boutiquegardenhotel.com',
    'https://boutiquegardenhotel.com',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    ARRAY[
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop'
    ],
    ARRAY['Garden View', 'Courtyard', 'Free WiFi', 'Spa', 'Restaurant', 'Pet Friendly', 'Historic Architecture'],
    4.6,
    189.00
);
