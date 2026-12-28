CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  cooperation_type TEXT,
  message TEXT NOT NULL,
  source_page TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
