/*
  # Create pages table for editable content

  1. New Tables
    - `pages`
      - `id` (uuid, primary key)
      - `slug` (text, unique) - 'about' or 'contact'
      - `title` (text)
      - `content` (text) - JSON content for the page
      - `meta_description` (text)
      - `updated_at` (timestamp)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `pages` table
    - Add policy for public read access
    - Add policy for authenticated users to manage pages

  3. Initial Data
    - Insert default About and Contact page content
*/

CREATE TABLE IF NOT EXISTS pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  content jsonb NOT NULL DEFAULT '{}',
  meta_description text,
  updated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Public can read pages"
  ON pages
  FOR SELECT
  TO public
  USING (true);

-- Allow authenticated users to manage pages
CREATE POLICY "Authenticated users can manage pages"
  ON pages
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create trigger for updated_at
CREATE OR REPLACE FUNCTION update_pages_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_pages_updated_at
  BEFORE UPDATE ON pages
  FOR EACH ROW
  EXECUTE FUNCTION update_pages_updated_at();

-- Insert default About page content
INSERT INTO pages (slug, title, content, meta_description) VALUES (
  'about',
  'About BlogForge',
  '{
    "hero": {
      "title": "About BlogForge",
      "subtitle": "Empowering students and supporting guardians through quality educational content and personalized learning experiences."
    },
    "mission": {
      "title": "Our Mission",
      "description": "To bridge the gap between traditional education and modern learning needs through innovative content and personalized guidance.",
      "values": [
        {
          "title": "Student-Centered",
          "description": "Every piece of content is designed with students learning needs and success in mind.",
          "icon": "Users"
        },
        {
          "title": "Quality Content",
          "description": "Research-based, practical educational content that makes learning effective and enjoyable.",
          "icon": "BookOpen"
        },
        {
          "title": "Guardian Support",
          "description": "Helping parents and guardians understand and support their childrens educational journey.",
          "icon": "Heart"
        }
      ]
    },
    "about_sajid": {
      "title": "Meet Sajid Hasan",
      "description": "An experienced educator and technology enthusiast dedicated to transforming the learning experience for students across Bangladesh and beyond.",
      "credentials": [
        "Professional Educator & Tutor",
        "Personalized Learning Specialist",
        "Educational Content Creator"
      ],
      "philosophy": "Every student has unique potential. My role is to help them discover and nurture that potential through personalized guidance and innovative teaching methods."
    },
    "core_values": [
      {
        "title": "Excellence",
        "description": "Striving for the highest quality in education and content.",
        "icon": "Award"
      },
      {
        "title": "Care",
        "description": "Genuine concern for every students success and well-being.",
        "icon": "Heart"
      },
      {
        "title": "Innovation",
        "description": "Using modern methods to enhance traditional learning.",
        "icon": "Target"
      },
      {
        "title": "Community",
        "description": "Building a supportive learning community for all.",
        "icon": "Users"
      }
    ]
  }',
  'Learn about BlogForge, our mission to empower students through quality educational content, and meet Sajid Hasan, our experienced educator.'
);

-- Insert default Contact page content
INSERT INTO pages (slug, title, content, meta_description) VALUES (
  'contact',
  'Contact Us',
  '{
    "hero": {
      "title": "Get in Touch",
      "subtitle": "Have questions about our educational content or need personalized tutoring? We are here to help you succeed."
    },
    "intro": {
      "title": "Lets Connect",
      "description": "Whether you are a student seeking guidance, a parent looking for educational support, or someone interested in our content, we would love to hear from you."
    },
    "contact_info": [
      {
        "type": "email",
        "title": "Email",
        "description": "Send us a message anytime",
        "value": "contact@blogforge.com",
        "link": "mailto:contact@blogforge.com",
        "icon": "Mail"
      },
      {
        "type": "phone",
        "title": "Phone",
        "description": "Call us during business hours",
        "value": "+880 123 456 7890",
        "link": "tel:+8801234567890",
        "icon": "Phone"
      },
      {
        "type": "location",
        "title": "Location",
        "description": "Dhaka, Bangladesh\nServing students nationwide",
        "value": "Dhaka, Bangladesh",
        "icon": "MapPin"
      },
      {
        "type": "response_time",
        "title": "Response Time",
        "description": "We typically respond within 24 hours\nFaster response for urgent educational queries",
        "value": "24 hours",
        "icon": "Clock"
      }
    ],
    "faq": [
      {
        "question": "What subjects do you cover in your tutoring?",
        "answer": "We provide comprehensive tutoring across all major subjects including Mathematics, Science, English, Bengali, and specialized exam preparation for SSC, HSC, and university admissions."
      },
      {
        "question": "Do you offer online tutoring sessions?",
        "answer": "Yes! We provide both in-person and online tutoring sessions to accommodate different learning preferences and geographical locations."
      },
      {
        "question": "How can parents track their childs progress?",
        "answer": "We provide regular progress reports and maintain open communication with parents through scheduled meetings and updates on their childs academic development."
      },
      {
        "question": "What makes your teaching approach different?",
        "answer": "Our approach combines traditional teaching methods with modern educational technology, personalized learning plans, and a focus on building both academic skills and confidence."
      }
    ]
  }',
  'Contact BlogForge for educational support, tutoring services, and personalized learning guidance. Get in touch with Sajid Hasan for professional education services.'
);