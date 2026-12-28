# Gestión del APR — proyecto inicial

Aplicación web inicial React + TypeScript + Vite + Supabase.

## Configuración
1. Configura las variables VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en el entorno de ejecución.
2. Instala dependencias con npm install.
3. Ejecuta npm run dev; para validar compilación ejecuta npm run build.
4. Usa el botón de la pantalla para comprobar el endpoint de autenticación de Supabase.

No agregues claves sb_secret_ ni service_role al frontend. No subas .env.local a GitHub.

## Estado
Scaffold inicial, no sistema productivo. Aún faltan autenticación completa, esquema y políticas RLS revisadas, módulos de negocio, PDFs, correo, pagos y despliegue. No ingresar datos reales hasta implementar y probar controles de acceso y seguridad.
