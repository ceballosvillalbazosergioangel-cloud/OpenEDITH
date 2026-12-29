@echo off
setlocal
title Instalar E.D.I.T.H.
cd /d "%~dp0"
echo ============================================
echo   E.D.I.T.H. - instalacion en un clic
echo   No cierres esta ventana, jefe.
echo ============================================
echo.

where uv >nul 2>nul
if errorlevel 1 (
  echo [1/5] Instalando uv...
  powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://astral.sh/uv/install.ps1 | iex"
  set "PATH=%USERPROFILE%\.local\bin;%PATH%"
) else (
  echo [1/5] uv ya esta instalado.
)

where node >nul 2>nul
if errorlevel 1 (
  echo [2/5] Instalando Node.js 22 con winget...
  winget install -e --id OpenJS.NodeJS.22 --accept-source-agreements --accept-package-agreements
  echo.
  echo Node se instalo. Cierra esta ventana y vuelve a dar doble clic
  echo a "Instalar EDITH.cmd" para terminar.
  pause
  exit /b 0
) else (
  echo [2/5] Node ya esta instalado.
)

echo [3/5] Instalando el cuerpo de E.D.I.T.H. (tarda unos minutos)...
uv sync --extra desktop --extra voice --extra ultron-desktop --extra browser
if errorlevel 1 goto :error

echo [4/5] Instalando la interfaz...
cd frontend
call npx -y npm@11.19.0 install
if errorlevel 1 goto :error
cd ..

echo [5/5] Creando accesos directos y arrancando...
call "Start EDITH.cmd" --shortcut
call "Start EDITH.cmd" --setup
echo.
echo Listo, jefe. E.D.I.T.H. esta instalada.
pause
exit /b 0

:error
echo.
echo [X] Algo fallo. Toma captura de esta ventana y mandasela a E.D.I.T.H.
pause
exit /b 1
