@echo off
chcp 65001 >nul
title 《矿床学》期末复习工作台 - 本地服务器
echo ============================================================
echo   《矿床学》期末复习工作台（以复习总结为纲）
echo   正在启动本地 HTTP 服务，稍后将自动打开默认浏览器...
echo   电脑访问：http://localhost:8766
echo   手机访问（同一 Wi-Fi）：请使用下方局域网 IPv4 地址加 :8766
echo ------------------------------------------------------------
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4"') do echo   局域网地址：http://%%a:8766
echo ------------------------------------------------------------
echo   按 Ctrl+C 关闭服务（也可直接双击 index.html 离线打开）
echo ============================================================
cd /d "%~dp0"
start "" http://localhost:8766
python -m http.server 8766 --bind 0.0.0.0
pause
