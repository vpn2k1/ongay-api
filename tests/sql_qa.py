import sqlite3, pathlib, subprocess, json, tempfile
root=pathlib.Path(__file__).resolve().parents[1]
c=sqlite3.connect(':memory:');c.executescript((root/'migrations/0001_init.sql').read_text());sql=subprocess.check_output(['node','scripts/import-content.js'],cwd=root,text=True);c.executescript(sql);c.executescript(sql);assert c.execute('select count(*) from lessons').fetchone()[0]==8;assert c.execute('select count(*) from lesson_versions').fetchone()[0]==8;assert c.execute('select count(*) from lessons where active_version is not null').fetchone()[0]==0
l=json.loads((root/'content/lessons.json').read_text())[0];l.update(version=2,status='published',reviewedAt='2026-12-10',sourceUrl='https://example.test/test-only');[q.update(version=2) for q in l['questions']]
with tempfile.NamedTemporaryFile(mode='w',suffix='.json') as f:
 json.dump([l],f);f.flush();c.executescript(subprocess.check_output(['node','scripts/import-content.js',f.name],cwd=root,text=True))
assert c.execute('select active_version from lessons where id=?',(l['id'],)).fetchone()[0]==2
print('PASS: SQLite migration, idempotent demo import, demo not published, versioned published test fixture. Not a remote D1 test.')
