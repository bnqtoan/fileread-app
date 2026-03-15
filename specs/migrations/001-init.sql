-- Product state database for autonomous workflow
-- Run: .claude/scripts/auto-db.sh init

CREATE TABLE IF NOT EXISTS _migrations (
  id TEXT PRIMARY KEY,
  applied_at TEXT DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO _migrations (id) VALUES ('001-init');

CREATE TABLE IF NOT EXISTS features (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  status TEXT DEFAULT 'backlog', -- backlog, spec, red, green, review, done
  priority INTEGER DEFAULT 0,
  branch TEXT,
  assignee TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  branch TEXT,
  feature_id TEXT,
  agent TEXT,
  status TEXT DEFAULT 'active', -- active, completed, failed
  context_snapshot TEXT, -- JSON
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (feature_id) REFERENCES features(id)
);

CREATE TABLE IF NOT EXISTS decisions (
  id TEXT PRIMARY KEY,
  feature_id TEXT,
  question TEXT,
  decision TEXT,
  reasoning TEXT,
  decided_by TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (feature_id) REFERENCES features(id)
);

CREATE TABLE IF NOT EXISTS opportunities (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  source TEXT,
  problem TEXT,
  status TEXT DEFAULT 'new', -- new, reviewed, accepted, rejected
  created_at TEXT DEFAULT (datetime('now'))
);
