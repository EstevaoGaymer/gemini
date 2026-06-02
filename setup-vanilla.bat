@echo off
echo 🚀 Gemini Chat - Setup Completo (Vanilla JS)
echo ==============================================
echo.

REM Backend
echo 📦 Instalando dependências do Backend...
cd backend
call npm install
if errorlevel 1 (
    echo ❌ Erro ao instalar backend!
    pause
    exit /b 1
)
echo ✅ Backend instalado!
echo.

REM Frontend
echo 📦 Instalando dependências do Frontend...
cd ..\frontend
call npm install
if errorlevel 1 (
    echo ❌ Erro ao instalar frontend!
    pause
    exit /b 1
)
echo ✅ Frontend instalado!
echo.

echo 📋 Próximos passos:
echo.
echo 1. Configure as variáveis de ambiente:
echo    - backend\.env (copie de backend\.env.example)
echo    - Adicione: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GEMINI_API_KEY
echo.
echo 2. Inicie o servidor backend (em uma terminal):
echo    cd backend ^&^& npm run dev
echo.
echo 3. Inicie o servidor frontend (em outra terminal):
echo    cd frontend ^&^& npm run dev
echo.
echo 4. Abra http://localhost:3000 no navegador
echo.
echo ✨ Tudo pronto!
echo.
echo 📚 Leia SETUP_GUIDE.md para instruções detalhadas
echo 📚 Leia FRONTEND_VANILLA.md para saber mais sobre o frontend
echo.
pause
