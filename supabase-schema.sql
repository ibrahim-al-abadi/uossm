-- 1. Create Specialties Table
CREATE TABLE specialties (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  "availableDays" INTEGER[] NOT NULL,
  "availableTimes" TEXT[] NOT NULL,
  "maxPerSlot" INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Create Bookings Table
CREATE TABLE bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  "bookingNumber" TEXT NOT NULL,
  "fullName" TEXT NOT NULL,
  phone TEXT NOT NULL,
  age INTEGER NOT NULL,
  gender TEXT NOT NULL,
  specialty TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  notes TEXT,
  status TEXT DEFAULT 'pending' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Enable Row Level Security
ALTER TABLE specialties ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- 4. Policies for Specialties (Public access since auth is handled locally via password)
CREATE POLICY "Allow public read access on specialties" ON specialties FOR SELECT USING (true);
CREATE POLICY "Allow public insert on specialties" ON specialties FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update on specialties" ON specialties FOR UPDATE USING (true);
CREATE POLICY "Allow public delete on specialties" ON specialties FOR DELETE USING (true);

-- 5. Policies for Bookings (Public access since auth is handled locally via password)
CREATE POLICY "Allow public insert on bookings" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read on bookings" ON bookings FOR SELECT USING (true);
CREATE POLICY "Allow public update on bookings" ON bookings FOR UPDATE USING (true);
CREATE POLICY "Allow public delete on bookings" ON bookings FOR DELETE USING (true);

-- 6. Enable Realtime for Admin Dashboard
alter publication supabase_realtime add table bookings;
alter publication supabase_realtime add table specialties;

