@echo off
REM Read PORT from .env file
for /f "tokens=2 delims==" %%a in ('findstr "^PORT=" .env') do set PORT=%%a

REM Start live-server with PORT from .env
live-server src/views --port=%PORT% --mount=/public:src/public