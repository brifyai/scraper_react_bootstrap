# AI Web Scraper - Frontend React puro

Esta es la versión migrada del frontend de Next.js a React puro con Vite.

## 🚀 Características

- ⚡ **React 19** con TypeScript
- 🛠️ **Vite** para desarrollo rápido
- 🎨 **Tailwind CSS** con diseño personalizado
- 🔄 **React Router** para navegación
- 🏪 **Zustand** para manejo de estado
- 📊 **React Query** para manejo de datos
- 🌙 **Tema claro/oscuro** automático
- 📱 **Responsive design**

## 📁 Estructura del proyecto

```
frontend/
├── src/
│   ├── components/          # Componentes React
│   │   ├── ui/             # Componentes UI básicos
│   │   ├── layout/         # Layouts (Header, Sidebar)
│   │   ├── entities/       # Componentes de entidades
│   │   ├── admin/          # Componentes de admin
│   │   └── theme/          # Sistema de temas
│   ├── pages/              # Páginas principales
│   ├── hooks/              # Hooks personalizados
│   ├── services/           # Servicios API
│   ├── stores/             # Estado global (Zustand)
│   ├── lib/                # Utilidades y configuración
│   ├── types/              # Tipos TypeScript
│   └── utils/              # Funciones utilitarias
├── public/                 # Archivos estáticos
└── index.html              # HTML principal
```

## 🛠️ Desarrollo

### Prerrequisitos
- Node.js 18+
- npm o yarn

### Instalación
```bash
cd frontend
npm install
```

### Iniciar desarrollo
```bash
npm run dev
```
La aplicación estará disponible en http://localhost:3001

### Build para producción
```bash
npm run build
```

### Preview de producción
```bash
npm run preview
```

## 🔧 Configuración

### Variables de entorno
Las variables de entorno se configuran en el archivo `.env` en la raíz del proyecto:

```env
# API URL
VITE_API_URL=http://localhost:3000

# Otras variables de configuración
```

### Proxy配置
El desarrollo está configurado con proxy hacia el backend en `vite.config.ts`:

```typescript
server: {
  port: 3001,
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    },
  },
}
```

## 🚨 Cambios importantes vs Next.js

### Routing
- **Next.js**: `useRouter()`, `usePathname()`, `<Link href="">`
- **React**: `useNavigate()`, `useLocation()`, `<Link to="">`

### Layouts
- **Next.js**: Layouts anidados automáticos
- **React**: Layouts manuales con componentes

### Imports
- **Next.js**: `import { useRouter } from 'next/navigation'`
- **React**: `import { useNavigate } from 'react-router-dom'`

### Configuración
- **Next.js**: `next.config.ts`
- **React**: `vite.config.ts`

## 📦 Dependencias principales

- **React 19**: Framework principal
- **React Router**: Navegación
- **Vite**: Build tool
- **Tailwind CSS**: Estilos
- **Radix UI**: Componentes accesibles
- **Zustand**: Estado global
- **React Query**: Manejo de datos
- **TypeScript**: Tipado estático

## 🔄 Comandos útiles

```bash
# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev

# Build
npm run build

# Preview
npm run preview

# Linting
npm run lint

# Type check
npm run type-check
```

## 🐛 Solución de problemas

### Error de alias @/
Si tienes problemas con los alias `@/`, verifica:
1. `tsconfig.json` tenga la configuración de paths
2. `vite.config.ts` tenga la configuración de resolve.alias

### Problemas con Tailwind
1. Verifica que `tailwind.config.js` esté configurado
2. Asegúrate que `postcss.config.js` exista
3. Revisa que `src/index.css` incluya las directivas @tailwind

### Proxy no funciona
1. Verifica que el backend esté corriendo en el puerto 3000
2. Revisa la configuración en `vite.config.ts`
3. Reinicia el servidor de desarrollo

## 📈 Rendimiento

La migración a Vite + React puro ofrece:
- ✅ Tiempos de inicio más rápidos
- ✅ Hot Module Replacement (HMR) más eficiente
- ✅ Build más rápido
- ✅ Menos configuración compleja
- ✅ Mejor experiencia de desarrollo

## 🚀 Despliegue

### Vercel
```bash
npm run build
# Deploy la carpeta dist/
```

### Netlify
```bash
npm run build
# Deploy la carpeta dist/
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "run", "preview"]
