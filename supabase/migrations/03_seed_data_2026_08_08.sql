-- Seed data for Portfolio
-- Mirrors the local fallback content used during development.
-- Idempotent: only inserts when the tables are empty.

SET search_path TO portfolio;

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM projects) THEN
        INSERT INTO projects (id, title, slug, tagline, description, long_description, category, color, repo_url, featured, published) VALUES
        ('collabedit', 'CollabEdit', 'collabedit', 'Real-Time Collaboration App',
         'A real-time collaborative editing app with live cursors, presence awareness and version history.',
         'CollabEdit is a collaborative editing platform built for teams that need to write together. It uses operational transforms over WebSockets to keep every document in sync across users, with live cursor positions, presence indicators and a full version history timeline so nothing is ever lost.',
         'Real-Time', '#6d5ef2', 'https://github.com/bokamosoglen', TRUE, TRUE),
        ('secureshop', 'SecureShop', 'secureshop', 'Secure E-Commerce Platform',
         'A secure e-commerce platform with encrypted checkout, PCI-aligned payments and fraud detection.',
         'SecureShop is an e-commerce platform engineered around security. It encrypts payment data in transit and at rest, aligns checkout flows to PCI DSS requirements, and layers in rules-based fraud detection that flags risky orders before they are processed.',
         'E-Commerce', '#0ea5a4', 'https://github.com/bokamosoglen', TRUE, TRUE),
        ('devpulse', 'DevPulse', 'devpulse', 'DevOps Monitoring Dashboard',
         'A real-time DevOps monitoring dashboard with live metrics, incident alerts and automated deployments.',
         'DevPulse gives engineering teams a single pane of glass over their infrastructure. It streams live CPU, memory and request metrics, raises incident alerts the moment thresholds break, and wires into CI pipelines to trigger automated deployments and rollbacks.',
         'DevOps', '#34d399', 'https://github.com/bokamosoglen', TRUE, TRUE);

        INSERT INTO project_tech (project_id, tech) VALUES
        ('collabedit', 'React'), ('collabedit', 'TypeScript'), ('collabedit', 'WebSockets'), ('collabedit', 'CRDT'), ('collabedit', 'Redis'), ('collabedit', 'Node.js'),
        ('secureshop', 'React'), ('secureshop', 'Stripe'), ('secureshop', 'Node.js'), ('secureshop', 'PostgreSQL'), ('secureshop', 'Redis'), ('secureshop', 'Docker'),
        ('devpulse', 'React'), ('devpulse', 'Go'), ('devpulse', 'Grafana'), ('devpulse', 'Prometheus'), ('devpulse', 'Kubernetes'), ('devpulse', 'Docker');

        INSERT INTO project_features (project_id, feature) VALUES
        ('collabedit', 'Live cursors & presence for every collaborator'),
        ('collabedit', 'Operational transforms keep documents conflict-free'),
        ('collabedit', 'Version history with one-click restore'),
        ('collabedit', 'Optimistic UI updates with offline-aware sync'),
        ('secureshop', 'End-to-end encrypted checkout flow'),
        ('secureshop', 'PCI-aligned payment handling via Stripe'),
        ('secureshop', 'Rules-based fraud detection engine'),
        ('secureshop', 'Admin dashboard with live order analytics'),
        ('devpulse', 'Live metrics streaming from multiple clusters'),
        ('devpulse', 'Anomaly-based incident alerting with paging'),
        ('devpulse', 'CI integration for automated deploys & rollbacks'),
        ('devpulse', 'Multi-environment topology map');
    END IF;

    IF NOT EXISTS (SELECT 1 FROM skills) THEN
        INSERT INTO skills (id, name, category, level) VALUES
        ('react', 'React', 'Frontend', 90),
        ('angular', 'Angular', 'Frontend', 85),
        ('typescript', 'TypeScript', 'Frontend', 88),
        ('css', 'CSS / UI Engineering', 'Frontend', 92),
        ('java', 'Java', 'Backend', 85),
        ('kotlin', 'Kotlin', 'Backend', 80),
        ('spring', 'Spring Boot', 'Backend', 80),
        ('node', 'Node.js', 'Backend', 82),
        ('postgres', 'PostgreSQL', 'Database', 80),
        ('sql', 'SQL', 'Database', 85),
        ('docker', 'Docker', 'DevOps', 75),
        ('linux', 'Linux', 'DevOps', 78);
    END IF;

    IF NOT EXISTS (SELECT 1 FROM experience) THEN
        INSERT INTO experience (id, role, company, period, description, current) VALUES
        ('freelance', 'Freelance Full-Stack Developer', 'Glen Tech', 'Present',
         'Designing and building web applications for clients — from product UI/UX through to scalable backend systems.',
         TRUE);

        INSERT INTO experience_tech (experience_id, tech) VALUES
        ('freelance', 'React'), ('freelance', 'Angular'), ('freelance', 'Spring Boot'), ('freelance', 'PostgreSQL');
    END IF;

    IF NOT EXISTS (SELECT 1 FROM education) THEN
        INSERT INTO education (id, school, qualification, period, description) VALUES
        ('tut', 'Tshwane University of Technology', 'Information Technology (Development)', 'In Progress',
         'Specialising in software development, web engineering and systems analysis.');
    END IF;
END $$;
