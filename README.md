# 🎓 UniEventos — Sistema de Gestión de Eventos Universitarios

Plataforma web desarrollada con **React** para administrar eventos académicos universitarios: conferencias, talleres, seminarios y charlas especializadas.

## 🚀 Tecnologías

| Tecnología | Uso |
|---|---|
| React 18 + Vite | Framework y build tool |
| React Router v6 | Navegación SPA |
| Axios | Consumo de API REST |
| Bootstrap 5 | Diseño responsive |
| json-server | Mock API REST local |
| Jest + React Testing Library | Pruebas unitarias |
| Context API | Estado global |

## 📋 Funcionalidades

### Módulo de Eventos
- ✅ Registrar, visualizar, consultar y editar eventos
- ✅ Eliminar eventos con confirmación
- ✅ Buscar por nombre o categoría
- ✅ Filtrar por estado y fecha
- ✅ Estados: Programado / En curso / Finalizado

### Módulo de Participantes
- ✅ CRUD completo de participantes
- ✅ Búsqueda por nombre, correo o código

### Módulo de Inscripciones
- ✅ Inscribir participantes en eventos
- ✅ Ver participantes inscritos por evento
- ✅ Desinscribir participantes
- ✅ Control de capacidad máxima

## 🗂️ Estructura del Proyecto

```
src/
├── api/
│   ├── axiosInstance.js
│   ├── eventoService.js
│   ├── participanteService.js
│   └── inscripcionService.js
├── components/
│   ├── Navbar.jsx
│   ├── EventCard.jsx
│   ├── StatusBadge.jsx
│   ├── Loading.jsx
│   ├── EmptyState.jsx
│   └── Alert.jsx
├── context/
│   ├── EventContext.jsx
│   └── ParticipantContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── EventList.jsx
│   ├── EventForm.jsx
│   ├── EventDetail.jsx
│   ├── EventRegistrations.jsx
│   ├── ParticipantList.jsx
│   └── ParticipantForm.jsx
└── __tests__/
    ├── StatusBadge.test.jsx
    ├── Alert.test.jsx
    ├── EmptyState.test.jsx
    ├── EventForm.test.jsx
    └── ParticipantForm.test.jsx
```

## 🛣️ Rutas

| Ruta | Componente |
|---|---|
| `/` | Dashboard / Home |
| `/events` | Lista de eventos |
| `/events/new` | Crear evento |
| `/events/:id` | Detalle del evento |
| `/events/:id/edit` | Editar evento |
| `/events/:id/registrations` | Inscritos del evento |
| `/participants` | Lista de participantes |
| `/participants/new` | Registrar participante |
| `/participants/:id/edit` | Editar participante |

## 🔌 API REST (json-server)

```
GET    /eventos
GET    /eventos/:id
POST   /eventos
PUT    /eventos/:id
DELETE /eventos/:id

GET    /participantes
GET    /participantes/:id
POST   /participantes
PUT    /participantes/:id
DELETE /participantes/:id

POST   /inscripciones
GET    /inscripciones?eventoId=:id
DELETE /inscripciones/:id
```

## ⚙️ Instalación y Uso

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar la API (json-server) — Terminal 1
```bash
npm run api
```
> La API quedará disponible en `http://localhost:3001`

### 3. Iniciar la aplicación — Terminal 2
```bash
npm run dev
```
> La app quedará disponible en `http://localhost:5173`

### 4. Ejecutar pruebas
```bash
npm test
```

## 🧪 Pruebas

Las pruebas están implementadas con **Jest** y **React Testing Library** y cubren:
- Renderizado de componentes (`StatusBadge`, `Alert`, `EmptyState`)
- Formularios controlados (`EventForm`, `ParticipantForm`)
- Validaciones de campos
- Eventos de usuario (click, change)
- Botones de acción

## 👥 Equipo de Desarrollo

Proyecto universitario — Frontend con React
