# 🚀 AI Web Scraper - Aplicación Unificada

## 📋 Resumen

Esta es la **aplicación unificada de React** que combina todo el proyecto en una sola aplicación Next.js moderna y completa.

## ✨ Características

- **Una sola aplicación React** (Next.js)
- **Frontend moderno** con React 19 + TypeScript
- **Backend integrado** con Express
- **Base de datos** con Supabase
- **UI components** con Radix UI + Tailwind CSS
- **Autenticación** con JWT
- **Gestión de estado** con Zustand
- **Consultas de datos** con React Query

## 🏗️ Estructura de la Aplicación

```
/app/                          # Aplicación Next.js principal
├── dashboard/                 # Páginas del dashboard
│   ├── entities/             # Gestión de entidades
│   ├── my-sources/           # Fuentes de noticias
│   ├── my-articles/          # Artículos guardados
│   ├── ai-search/           # Búsqueda con IA
│   ├── settings/            # Configuración
│   └── admin/               # Panel administrativo
│       ├── overview/        # Resumen admin
│       ├── ai-tokens/       # Tokens IA
│       └── ...             # Más páginas admin
├── login/                    # Página de login
├── page.tsx                  # Página principal
└── layout.tsx               # Layout principal

/src/                        # Componentes y utilidades
├── components/              # Componentes React
│   ├── ui/                 # Componentes base UI
│   ├── layout/             # Layout components
│   ├── admin/              # Componentes admin
│   └── ...                 # Más componentes
├── services/               # Servicios API
├── stores/                 # Estado global
├── hooks/                  # Custom hooks
├── types/                  # Tipos TypeScript
└── utils/                  # Utilidades
```

## 📱 Páginas Principales

### Páginas de Usuario
- **`/`** - Redirigir a login o dashboard
- **`/login`** - Autenticación de usuarios
- **`/dashboard`** - Dashboard principal
- **`/dashboard/entities`** - Gestión de entidades
- **`/dashboard/my-sources`** - Mis fuentes de noticias
- **`/dashboard/my-articles`** - Mis artículos guardados
- **`/dashboard/ai-search`** - Búsqueda con IA
- **`/dashboard/settings`** - Configuración personal

### Páginas de Administrador
- **`/dashboard/admin/overview`** - Panel general
- **`/dashboard/admin/ai-tokens`** - Tokens de IA
- **`/dashboard/admin/entities`** - Admin entidades
- **`/dashboard/admin/users`** - Admin usuarios
- **`/dashboard/admin/scraper`** - Configuración scraper
- **`/dashboard/admin/system`** - Sistema
- **`/dashboard/admin/cache`** - Cache
- **`/dashboard/admin/queues`** - Colas
- **`/dashboard/admin/stats`** - Estadísticas

## 🛠️ Tecnologías Utilizadas

### Frontend
- **Next.js 16** - Framework React
- **React 19** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **Radix UI** - Componentes base
- **Lucide React** - Iconos
- **React Query** - Gestión de datos
- **Zustand** - Estado global
- **React Hot Toast** - Notificaciones

### Backend
- **Express** - Servidor API
- **Supabase** - Base de datos
- **JWT** - Autenticación
- **BullMQ** - Colas de trabajo
- **Puppeteer** - Web scraping

## 🚀 Comandos

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar producción
npm run start

# Linting
npm run lint

# Verificación de tipos
npm run type-check
```

## 📁 Migración Realizada

### De múltiples frontends a uno solo:

1. **Frontend independiente** (`/frontend/`) - Migrado y unificado
2. **Frontend Next.js** (`/app/`) - Base principal
3. **Servicios compartidos** - Unificados
4. **Componentes** - Reutilizados y optimizados

### Páginas Creadas/Migradas:
- ✅ Login mejorado
- ✅ Dashboard principal
- ✅ Entidades (nueva)
- ✅ Mis fuentes (nueva)
- ✅ Mis artículos (nueva)
- ✅ Búsqueda IA (nueva)
- ✅ Configuración (nueva)
- ✅ Todas las páginas admin (existentes)

## 🎯 Ventajas de la Unificación

1. **Una sola base de código** - Mantenimiento simplificado
2. **Consistencia visual** - Diseño unificado
3. **Gestión de estado centralizada** - Mejor rendimiento
4. **Routing unificado** - Navegación coherente
5. **Componentes reutilizables** - Código más limpio
6. **Deploy simplificado** - Un solo servidor

## 🔧 Configuración

### Variables de Entorno
```env
# API
NEXT_PUBLIC_API_URL=http://localhost:3000

# Base de datos
DATABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key

# JWT
JWT_SECRET=your_jwt_secret

# AI Services
CHUTES_AI_API_KEY=your_api_key
```

## 📱 Responsive Design

La aplicación es completamente responsive y funciona en:
- 📱 Móviles
- 💻 Tablets  
- 🖥️ Desktop
- 🖥️ Large screens

## 🔒 Seguridad

- Autenticación JWT
- Rutas protegidas
- Validación de datos
- Sanitización de inputs
- Rate limiting
- CORS configurado

## 📊 Features Incluidas

- ✅ Autenticación completa
- ✅ Dashboard personalizable
- ✅ Gestión de fuentes
- ✅ Artículos con IA
- ✅ Búsqueda inteligente
- ✅ Panel administrativo
- ✅ Configuración avanzada
- ✅ Notificaciones en tiempo real
- ✅ Métricas y estadísticas
- ✅ Exportación de datos

---

## 🎉 ¡Proyecto Unificado Completado!

Esta aplicación representa la **versión definitiva unificada** del AI Web Scraper, con todas las funcionalidades en una sola aplicación React moderna y escalable.

**Estado:** ✅ **COMPLETADO** - Una sola aplicación React 100% funcional