-- Portfolio Database Schema
-- Bokamoso Glen — Glen Tech portfolio site
-- Created: 2026-08-08
-- Isolated in its own schema so it never collides with existing app data.

CREATE SCHEMA IF NOT EXISTS portfolio;
SET search_path TO portfolio;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Projects
CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    tagline VARCHAR(255),
    description TEXT,
    long_description TEXT,
    category VARCHAR(100),
    color VARCHAR(16) DEFAULT '#4ade80',
    image TEXT,
    demo_url TEXT,
    repo_url TEXT,
    featured BOOLEAN DEFAULT FALSE,
    published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS project_tech (
    project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    tech VARCHAR(100) NOT NULL,
    PRIMARY KEY (project_id, tech)
);

CREATE TABLE IF NOT EXISTS project_features (
    project_id VARCHAR(64) NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    feature TEXT NOT NULL
);

-- Skills
CREATE TABLE IF NOT EXISTS skills (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    level INTEGER CHECK (level BETWEEN 0 AND 100)
);

-- Experience
CREATE TABLE IF NOT EXISTS experience (
    id VARCHAR(64) PRIMARY KEY,
    role VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    period VARCHAR(100),
    description TEXT,
    current BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS experience_tech (
    experience_id VARCHAR(64) NOT NULL REFERENCES experience(id) ON DELETE CASCADE,
    tech VARCHAR(100) NOT NULL,
    PRIMARY KEY (experience_id, tech)
);

-- Education
CREATE TABLE IF NOT EXISTS education (
    id VARCHAR(64) PRIMARY KEY,
    school VARCHAR(255) NOT NULL,
    qualification VARCHAR(255),
    period VARCHAR(100),
    description TEXT
);

-- Contact messages
CREATE TABLE IF NOT EXISTS contact_messages (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
