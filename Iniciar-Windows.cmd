@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
 where py >nul 2>nul
 if not errorlevel 1 (
   py -3.12 -m venv .venv
 ) else (
   if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe" (
     "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe" -m venv .venv
   ) else (
     python -m venv .venv
   )
 )
)
if not exist ".venv\Scripts\python.exe" goto erro
set "PY=.venv\Scripts\python.exe"
"%PY%" -m pip install --disable-pip-version-check -r requirements.txt || goto erro
"%PY%" manage.py migrate --noinput || goto erro
"%PY%" manage.py check || goto erro
echo Abra http://127.0.0.1:8000/ e mantenha esta janela aberta.
"%PY%" serve.py
if errorlevel 1 goto erro
exit /b
:erro
echo Confira o Python 3.12, a internet e os requisitos no README.md.
pause
exit /b 1
