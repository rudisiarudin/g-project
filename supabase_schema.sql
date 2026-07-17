-- G-Project Supabase Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT CHECK (role IN ('visitor', 'creator', 'client', 'collector', 'curator', 'admin')) DEFAULT 'visitor',
    display_name TEXT,
    username TEXT UNIQUE,
    avatar_url TEXT,
    cover_url TEXT,
    bio TEXT,
    location TEXT,
    website TEXT,
    instagram TEXT,
    behance TEXT,
    linkedin TEXT,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Creator Profiles Table
CREATE TABLE creator_profiles (
    profile_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    professional_title TEXT,
    disciplines TEXT[], -- Array of disciplines e.g., 'Branding', 'Photography'
    skills TEXT[],
    tools TEXT[],
    experience_level TEXT,
    available_for_work BOOLEAN DEFAULT FALSE,
    pricing_type TEXT,
    response_time TEXT
);

-- 3. Works Table
CREATE TABLE works (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    creator_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    category TEXT,
    subcategory TEXT,
    cover_image TEXT,
    year INTEGER,
    project_type TEXT, -- Portfolio Project, Original Artwork, Certified Original, Limited Edition, Collaborative Project
    client_name TEXT,
    visibility TEXT DEFAULT 'public',
    certification_status TEXT DEFAULT 'none', -- none, under_review, certified, rejected
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Work Media Table
CREATE TABLE work_media (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    work_id UUID REFERENCES works(id) ON DELETE CASCADE,
    file_url TEXT NOT NULL,
    media_type TEXT, -- image, video
    display_order INTEGER,
    caption TEXT
);

-- 5. Contributors Table
CREATE TABLE contributors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    work_id UUID REFERENCES works(id) ON DELETE CASCADE,
    creator_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    role TEXT,
    contribution_description TEXT
);

-- 6. Artwork Certificates Table
CREATE TABLE artwork_certificates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    work_id UUID REFERENCES works(id) ON DELETE CASCADE,
    artwork_number TEXT UNIQUE, -- e.g. GP#0001
    archive_code TEXT UNIQUE, -- e.g. GP-2026-0001
    certificate_code TEXT UNIQUE, -- e.g. CERT-GP-2026-0001
    creator_name TEXT,
    medium TEXT,
    dimensions TEXT,
    completion_date DATE,
    edition_type TEXT, -- Original, Limited Edition
    edition_number TEXT,
    total_editions INTEGER,
    registration_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    certificate_status TEXT,
    certificate_pdf_url TEXT,
    qr_code_url TEXT,
    public_verification_slug TEXT UNIQUE
);

-- 7. Certification Requests Table
CREATE TABLE certification_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    work_id UUID REFERENCES works(id) ON DELETE CASCADE,
    creator_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    process_evidence TEXT[], -- Array of URLs
    ownership_declaration BOOLEAN DEFAULT FALSE,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status TEXT DEFAULT 'submitted', -- submitted, more_evidence_required, approved, rejected, revoked
    reviewer_notes TEXT,
    reviewed_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    reviewed_at TIMESTAMP WITH TIME ZONE
);

-- 8. Ownership Records Table
CREATE TABLE ownership_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    certificate_id UUID REFERENCES artwork_certificates(id) ON DELETE CASCADE,
    owner_name TEXT,
    owner_profile_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    acquired_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    transferred_at TIMESTAMP WITH TIME ZONE,
    visibility TEXT DEFAULT 'public'
);

-- 9. Project Inquiries Table
CREATE TABLE project_inquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    client_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    creator_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    project_title TEXT,
    project_description TEXT,
    budget TEXT,
    deadline DATE,
    status TEXT DEFAULT 'pending' -- pending, accepted, declined
);

-- 10. Likes Table
CREATE TABLE likes (
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    work_id UUID REFERENCES works(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, work_id)
);

-- 11. Bookmarks Table
CREATE TABLE bookmarks (
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    work_id UUID REFERENCES works(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, work_id)
);

-- 12. Follows Table
CREATE TABLE follows (
    follower_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    creator_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    PRIMARY KEY (follower_id, creator_id)
);

-- 13. Comments Table
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    work_id UUID REFERENCES works(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 14. Notifications Table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    type TEXT, -- e.g., 'like', 'comment', 'certification_update'
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Note: RLS (Row Level Security) policies will need to be added for each table to restrict access based on roles.
