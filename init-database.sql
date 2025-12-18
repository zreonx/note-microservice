-- Initialize separate database for each microservice
-- This script runs when PostgreSQL container starts for the first time

-- Create database for each service
CREATE DATABASE znotes_auth;
CREATE DATABASE znotes_users;
CREATE DATABASE znotes_notes;
CREATE DATABASE znotes_tags;

-- Grant permissions to znotes user
GRANT ALL PRIVILEGES ON DATABASE znotes_auth TO znotes;
GRANT ALL PRIVILEGES ON DATABASE znotes_users TO znotes;
GRANT ALL PRIVILEGES ON DATABASE znotes_notes TO znotes;
GRANT ALL PRIVILEGES ON DATABASE znotes_tags TO znotes;