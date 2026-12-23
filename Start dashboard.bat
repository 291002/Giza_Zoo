@echo off
cd /d "%~dp0"
start "" http://localhost:5193
node server.js
