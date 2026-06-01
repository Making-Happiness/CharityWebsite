@echo off
cd /d "%~dp0backend"
if not exist .venv (
  py -m venv .venv
)
call .venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
python main.py makemigrations app
python main.py migrate
echo Starting backend at http://localhost:8000
python main.py runserver 8000
pause
