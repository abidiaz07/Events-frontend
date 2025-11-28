# Events Management - Frontend

Aplicación web para gestión de eventos desarrollada con React y Vite. Interfaz responsiva con autenticación JWT.

## Descripción

Frontend completo para el sistema de gestión de eventos. Permite a los usuarios registrarse, crear eventos, gestionar categorías y registrarse en eventos de otros usuarios.

## Tecnologías

- React 18
- Vite
- React Router DOM v6
- Axios
- TailwindCSS
- Lucide React (iconos)
- React Hot Toast (notificaciones)
- date-fns (manejo de fechas)

## Instalación

1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd frontend
```

2. Instalar dependencias
```bash
npm install
```

3. Configurar variables de entorno

Copiar `.env.example` a `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Para producción, usar la URL del backend desplegado:
```env
VITE_API_URL=https://tu-backend.onrender.com/api
```

4. Iniciar en desarrollo
```bash
npm run dev
```

La aplicación estará en `http://localhost:5173`

## Scripts

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run preview  # Preview del build
npm run lint     # Linter
```

## Estructura

```
src/
├── components/
│   ├── Layout/
│   │   ├── Navbar.jsx
│   │   └── Layout.jsx
│   └── Loading.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Auth/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── VerifyEmail.jsx
│   ├── Categories/
│   │   └── CategoriesList.jsx
│   ├── Events/
│   │   ├── EventsList.jsx
│   │   ├── EventDetail.jsx
│   │   └── EventForm.jsx
│   └── Home.jsx
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── categoryService.js
│   └── eventService.js
├── App.jsx
├── main.jsx
└── index.css
```

## Rutas

### Públicas
- `/` - Home
- `/login` - Iniciar sesión
- `/register` - Registro

### Protegidas (requieren autenticación)
- `/events` - Lista de eventos
- `/events/:id` - Detalle de evento
- `/events/create` - Crear evento
- `/events/:id/edit` - Editar evento
- `/categories` - Gestión de categorías
- `/profile` - Perfil de usuario

## Autenticación

El sistema usa JWT almacenado en localStorage. El token se envía automáticamente en cada request mediante un interceptor de Axios.

Si el token expira o es inválido, el usuario es redirigido automáticamente al login.

## Responsive Design

La aplicación funciona correctamente en todos los tamaños de pantalla:

- Mobile (320px - 639px): Menú hamburguesa
- Tablet (640px - 1023px): Grid de 2 columnas
- Desktop (1024px+): Grid de 3 columnas

## Integración con Backend

Los servicios en `/src/services/` se comunican con el backend:

- `authService.js` - Login, registro, logout
- `categoryService.js` - CRUD de categorías
- `eventService.js` - CRUD de eventos, registro en eventos

Todas las respuestas se normalizan al formato:
```javascript
{
  success: true,
  data: {...},
  message: "..."
}
```

## Autor

Abigail Díaz

Trabajo Integrador Final - Programación Web - UTN
