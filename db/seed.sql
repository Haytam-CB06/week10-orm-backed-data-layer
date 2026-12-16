TRUNCATE tasks, projects, users RESTART IDENTITY CASCADE;

INSERT INTO users (email, name) VALUES
  ('amina@example.com', 'Amina'),
  ('ben@example.com', 'Ben'),
  ('chloe@example.com', 'Chloe');

INSERT INTO projects (owner_id, name) VALUES
  (1, 'Web App'),
  (1, 'Study Plan'),
  (2, 'Lab 9'),
  (2, 'Someday');

INSERT INTO tasks (project_id, title, note, done) VALUES
  (1, 'Set up the repo', NULL, true),
  (1, 'Build the task list', 'Server component', true),
  (1, 'Add the new-task form', 'Use a Server Action', false),
  (1, 'Fix the bugs', NULL, false),
  (2, 'Read Chapter 8', 'Keys and joins', false),
  (2, 'Practise SQL', NULL, false),
  (3, 'Start Postgres in Docker', NULL, true),
  (3, 'Write migrations', 'Three files', false);
