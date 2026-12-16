CREATE TABLE projects (
  id       SERIAL PRIMARY KEY,
  owner_id INT NOT NULL REFERENCES users(id),
  name     TEXT NOT NULL
);
