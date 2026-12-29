"""Build a separate offline fixture in a disposable Web A checkout. Run from web-a."""
import os
from pathlib import Path
import shutil
import subprocess

base = Path('../verification').resolve()
assert Path('src/components/middle/MiddleColumn.tsx').is_file(), 'Run from web-a next to verification'
assert not any(Path().glob('.env')) and not any(Path().glob('.env.*local')), 'Use a clean checkout'
inputs = ['demo.html', 'demo.tsx', 'fixture.config.ts']
created = []
try:
    for name in inputs:
        target = Path(name)
        with target.open('xb') as f:
            created.append(target)
            f.write((base / name).read_bytes())
    subprocess.run(['node', 'node_modules/vite/bin/vite.js', 'build', '--mode', 'development',
                    '--config', 'fixture.config.ts'], env={**os.environ,'APP_ENV':'test'}, check=True)
finally:
    for target in created:
        if target.read_bytes() == (base / target.name).read_bytes():
            target.unlink()
