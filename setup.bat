@echo off
echo 🚀 Gemini Chat - Setup Completo
echo ================================
echo.

REM Backend
echo 📦 Instalando dependências do Backend...
cd backend
call npm install
echo ✅ Backend instalado!
echo.

REM Frontend
echo 📦 Instalando dependências do Frontend...
cd ..\frontend
call npm install
echo ✅ Frontend instalado!
echo.

echo 📋 Próximos passos:
echo.
echo 1. Configure as variáveis de ambiente:
echo    - backend\.env (copie de backend\.env.example)
echo    - frontend\.env.local (copie de frontend\.env.local.example)
echo.
echo 2. Inicie o servidor (em uma terminal):
echo    cd backend ^&^& npm run dev
echo.
echo 3. Inicie a aplicação (em outra terminal):
echo    cd frontend ^&^& npm run dev
echo.
echo 4. Abra http://localhost:3000 no navegador
echo.
echo ✨ Tudo pronto!
pause
