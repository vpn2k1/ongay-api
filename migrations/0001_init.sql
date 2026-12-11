PRAGMA foreign_keys=ON;
CREATE TABLE lessons (id TEXT PRIMARY KEY, grade INTEGER NOT NULL CHECK(grade BETWEEN 6 AND 12), subject TEXT NOT NULL, chapter TEXT NOT NULL,title TEXT NOT NULL,active_version INTEGER);
CREATE INDEX idx_lessons_catalog ON lessons(grade,subject,chapter);
CREATE TABLE lesson_versions (lesson_id TEXT NOT NULL REFERENCES lessons(id), version INTEGER NOT NULL CHECK(version>0),status TEXT NOT NULL CHECK(status IN ('demo','draft','reviewed','published','withdrawn')),payload TEXT NOT NULL CHECK(json_valid(payload)), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(lesson_id,version));
CREATE TABLE reports (id TEXT PRIMARY KEY,lesson_id TEXT NOT NULL REFERENCES lessons(id),version INTEGER NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('answer','theory','other')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,status TEXT NOT NULL DEFAULT 'open', FOREIGN KEY(lesson_id,version) REFERENCES lesson_versions(lesson_id,version));
