# Dragon Ball Dex — Angular 22.2.0 + Flask + PWA
Windows 11 / VS Code / Python 3.11.9. Usa una versión de Node compatible con Angular 22 (por ejemplo Node 24.15 o posterior de la rama 24). No requiere MySQL ni Flutter.

## Inicio rápido
Abre esta carpeta en VS Code. En PowerShell:

```powershell
cd frontend
npm install
npm run build
cd ../backend
py -3.11 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```
Abre http://localhost:5000. Mantén Flask activo. Comprueba http://localhost:5000/api/health y http://localhost:5000/api/characters. Requiere internet para consultar datos e imágenes. Si npm informa que 22.2.0 no está disponible, verifica `npm view @angular/core versions` y `npm view @angular/cli versions`; ajusta versiones de Angular de forma compatible, no mezcles versiones del framework.

## Desarrollo
Con Flask activo, abre otra terminal en frontend y ejecuta `npm start`. Abre http://localhost:4200. El proxy envía /api a Flask. Para instalar la PWA usa la versión compilada en el puerto 5000, no ng serve.

## Android por USB
1. Instala Android SDK Platform-Tools: https://developer.android.com/tools/releases/platform-tools
2. Descomprime en C:\platform-tools. Activa opciones de desarrollador (pulsa siete veces Número de compilación en Ajustes), luego Depuración USB. Conecta con cable de datos, desbloquea y acepta la autorización RSA.
3. Con Flask activo, en otra terminal PowerShell:
```powershell
cd C:\platform-tools
.\adb.exe devices
.\adb.exe reverse tcp:5000 tcp:5000
```
4. En Chrome del teléfono abre http://localhost:5000. Verifica personajes. Menú ⋮ > Instalar aplicación o Añadir a pantalla de inicio (la opción depende de Chrome y del dispositivo). Abre el icono creado.
5. Mantén PC y servidor activos, cable conectado y conexión a internet. Al reconectar quizá debas repetir adb reverse. La caché guarda respuestas y recursos locales consultados tras activar el service worker, pero no garantiza funcionamiento offline completo ni imágenes externas.
6. Para quitar el túnel: `.\adb.exe reverse --remove tcp:5000`. Desactiva la depuración USB cuando termines.

## Arquitectura
Angular NgModule > HeroesList > HeroesService (HttpClient) > Flask Blueprint > https://dragonball-api.com/api/characters. Flask recorre páginas hasta que links.next queda vacío; el detalle usa el ID. El frontend conserva los datos de la API, incluido KI como texto para evitar pérdida de precisión. Los filtros son locales. El manifest y service worker son manuales, sin dependencia adicional. Flask sirve Angular compilado y API desde el mismo origen.

## Verificación
Python: se verificó la sintaxis; no se ejecutaron las rutas porque Flask no está instalado en el entorno de generación. La compilación Angular 22.2.0, API real y la instalación Android necesitan verificarse en tu PC; el entorno de generación no tiene acceso a npm ni a tu teléfono. No se incluyen node_modules ni entornos virtuales.
