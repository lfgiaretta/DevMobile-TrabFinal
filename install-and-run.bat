@echo off
REM Script para instalar e rodar o projeto em desenvolvimento no Windows
REM Execute: install-and-run.bat

echo Iniciando instalacao do projeto React Native CRUD...
echo.

REM Verificar se Node.js está instalado
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo Erro: Node.js nao esta instalado!
    echo Baixe em: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js encontrado: & node --version
echo.

REM Verificar se npm está instalado
where npm >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo Erro: npm nao esta instalado!
    pause
    exit /b 1
)

echo npm encontrado: & npm --version
echo.

REM Instalar dependências
echo Instalando dependencias...
call npm install

if %ERRORLEVEL% neq 0 (
    echo Erro ao instalar dependencias
    pause
    exit /b 1
)

echo Dependencias instaladas com sucesso!
echo.

REM Iniciar o servidor Expo
echo Iniciando servidor Expo...
echo.
echo Opcoes disponiveis:
echo   - Pressione 'i' para abrir no iOS
echo   - Pressione 'a' para abrir no Android
echo   - Pressione 'w' para abrir na Web
echo   - Escaneie o QR code com Expo Go
echo.

call npm start
pause
