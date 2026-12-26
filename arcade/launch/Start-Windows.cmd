@echo off
chcp 65001 >nul
pushd "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
 echo 请先从 https://nodejs.org/ 安装 Node.js 的 LTS 版本，然后重新打开。
 pause
 exit /b 1
)
node.exe start.cjs
if errorlevel 1 pause
popd
