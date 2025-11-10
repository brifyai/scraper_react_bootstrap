# 🗄️ Guía Paso a Paso: Configurar Supabase

## 📋 **Paso 1: Acceder al Dashboard**
1. **Abre tu navegador** y ve a: https://supabase.com/dashboard
2. **Inicia sesión** en tu cuenta de Supabase
3. **Selecciona tu proyecto**: `fuknwisjmmrfhxphcfwq`

## 📋 **Paso 2: Ir al SQL Editor**
1. **En el menú lateral izquierdo**, busca la sección "Database" (Base de datos)
2. **Haz clic en "SQL Editor"**
3. **Verás un editor de código** con un área de texto grande

## 📋 **Paso 3: Copiar el Schema SQL**

### Opción A: Desde el archivo
Si tienes el archivo local `supabase-schema-clean.sql`:
1. **Abre el archivo** en tu editor de texto favorito
2. **Copia todo el contenido** (Ctrl+A, Ctrl+C)

### Opción B: Desde GitHub
Si prefieres usar GitHub:
1. **Ve a**: https://github.com/brifyai/scraper_react_bootstrap/blob/main/supabase-schema-clean.sql
2. **Haz clic en el archivo** para abrirlo
3. **Copia todo el contenido** (Ctrl+A, Ctrl+C)

## 📋 **Paso 4: Ejecutar el SQL**
1. **Pega el contenido** en el editor SQL de Supabase
2. **Revisa que se vea bien** (debería ser código SQL con comandos CREATE TABLE, etc.)
3. **Haz clic en el botón "Run"** (ubicado en la parte superior del editor)
4. **Espera la ejecución** (puede tomar 10-30 segundos)

## 📋 **Paso 5: Verificar Resultado**
Después de ejecutar, deberías ver:
- ✅ **Mensaje de éxito** como "Success. No rows returned"
- ✅ **Lista de tablas creadas** en el panel izquierdo (Database > Tables)
- ✅ **No errores** en rojo

## 📋 **Paso 6: Verificar Tablas Creadas**
En el panel izquierdo, deberías ver estas tablas:
- `users`
- `public_urls`
- `saved_articles`
- `entities`
- `scraping_results`
- `ai_usage_logs`
- Y muchas más...

## ⚠️ **Si Hay Errores**
Si ves errores, probablemente sea por:
1. **Tablas ya existentes** - No hay problema, el SQL maneja esto
2. **Permisos** - Asegúrate de que estás usando la cuenta correcta
3. **Syntax errors** - Copia y pega nuevamente todo el SQL

## 🎯 **Resultado Final**
Una vez completado:
- ✅ **16 tablas principales** creadas
- ✅ **Índices y relaciones** configurados
- ✅ **Base de datos lista** para la aplicación
- ✅ **Listos para probar** la autenticación

---
**¿Listo para empezar con el Paso 1?** 🚀