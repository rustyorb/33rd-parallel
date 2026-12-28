@echo off
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":3333 .*LISTENING"') do taskkill /f /t /pid %%p
