@echo off
rem Le Quai 57 : ouvre la page sur http://localhost:8057 (double-clic sur Windows)
cd /d "%~dp0"
start "" http://localhost:8057/
python -m http.server 8057
