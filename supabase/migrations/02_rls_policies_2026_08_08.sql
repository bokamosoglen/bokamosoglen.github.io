-- Row Level Security Policies for Portfolio
-- Content is public-read, admin-write.
-- The Spring Boot backend uses the service role key, which bypasses RLS for writes.

SET search_path TO portfolio;

-- Projects: public read, service-role write
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_tech ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience_tech ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Anyone can read published portfolio content
CREATE POLICY "Public read projects" ON projects
    FOR SELECT USING (published = TRUE);

CREATE POLICY "Public read project_tech" ON project_tech
    FOR SELECT USING (TRUE);

CREATE POLICY "Public read project_features" ON project_features
    FOR SELECT USING (TRUE);

CREATE POLICY "Public read skills" ON skills
    FOR SELECT USING (TRUE);

CREATE POLICY "Public read experience" ON experience
    FOR SELECT USING (TRUE);

CREATE POLICY "Public read experience_tech" ON experience_tech
    FOR SELECT USING (TRUE);

CREATE POLICY "Public read education" ON education
    FOR SELECT USING (TRUE);

-- Contact messages: anonymous users may insert (the contact form)
CREATE POLICY "Public submit contact messages" ON contact_messages
    FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Public read contact messages" ON contact_messages
    FOR SELECT USING (FALSE);

-- Admin writes happen via the service-role key from Spring Boot (bypasses RLS).
-- For dashboard access from the browser with anon key, enable authenticated-only
-- write policies. Uncomment once a Supabase auth user is provisioned:
--
-- CREATE POLICY "Auth write projects" ON projects FOR ALL USING (auth.role() = 'authenticated');
-- CREATE POLICY "Auth write skills" ON skills FOR ALL USING (auth.role() = 'authenticated');
-- CREATE POLICY "Auth write experience" ON experience FOR ALL USING (auth.role() = 'authenticated');
-- CREATE POLICY "Auth write education" ON education FOR ALL USING (auth.role() = 'authenticated');
