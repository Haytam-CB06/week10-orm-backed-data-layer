CREATE TABLE tasks (
  id         SERIAL PRIMARY KEY,
  project_id INT NOT NULL REFERENCES projects(id),
  title      TEXT NOT NULL CHECK (length(trim(title)) > 0),
  note       TEXT,
  done       BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
