#  Sistema de Gestión de Turnos

Aplicación web CRUD completa para la gestión de turnos/citas utilizando MongoDB, Express, y JavaScript Vanilla.

##  Características

- **CRUD Completo**: Crear, Leer, Actualizar y Eliminar turnos
-  **Diseño Moderno**: Interfaz minimalista con efectos glassmorphism y gradientes
-  **Responsive**: Adaptable a dispositivos móviles y tablets
-  **Tema Oscuro**: Diseño elegante con colores vibrantes
-  **Tiempo Real**: Actualización instantánea de la lista de turnos
- **Notificaciones**: Feedback visual para cada acción

## Estructura del Proyecto

```
crudmongo/
├── server.js          # Servidor Express y API REST
├── index.html         # Estructura HTML
├── style.css          # Estilos CSS modernos
├── script.js          # Lógica del frontend
├── package.json       # Dependencias del proyecto
├── .gitignore         # Archivos ignorados por Git
└── README.md          # Este archivo
```

##  Tecnologías Utilizadas

### Backend
- **Node.js**: Entorno de ejecución de JavaScript
- **Express**: Framework web minimalista
- **MongoDB**: Base de datos NoSQL
- **Mongoose**: ODM para MongoDB
- **CORS**: Middleware para habilitar CORS

### Frontend
- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox y Grid
- **JavaScript (Vanilla)**: Lógica del cliente sin frameworks

##  Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

1. **Node.js** (versión 14 o superior)
   - Descarga desde: https://nodejs.org/

2. **MongoDB** (versión 4.4 o superior)
   - Descarga desde: https://www.mongodb.com/try/download/community
   - O usa MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

##  Instalación y Configuración

### Paso 1: Instalar Dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Este comando instalará:
- `express`: Framework web
- `mongoose`: ODM para MongoDB
- `cors`: Middleware para CORS

### Paso 2: Iniciar MongoDB

#### Opción A: MongoDB Local

Asegúrate de que MongoDB esté corriendo en tu máquina local:

**Windows:**
```bash
# Iniciar el servicio de MongoDB
net start MongoDB
```

**macOS/Linux:**
```bash
# Iniciar MongoDB
sudo systemctl start mongod
# o
mongod --dbpath /ruta/a/tu/carpeta/de/datos
```

#### Opción B: MongoDB Atlas (Cloud)

Si prefieres usar MongoDB Atlas:

1. Crea una cuenta en https://www.mongodb.com/cloud/atlas
2. Crea un cluster gratuito
3. Obtén tu connection string
4. Modifica `server.js` línea 19:
   ```javascript
   mongoose.connect('TU_CONNECTION_STRING_DE_ATLAS', {
     useNewUrlParser: true,
     useUnifiedTopology: true
   })
   ```

### Paso 3: Iniciar el Servidor

```bash
npm start
```

Deberías ver en la consola:
```
✅ Conectado a MongoDB
🚀 Servidor corriendo en http://localhost:3000
📊 Base de datos: gestion-turnos
```

### Paso 4: Abrir la Aplicación

Abre tu navegador y visita:
```
http://localhost:3000
```

## 📖 Uso de la Aplicación

### Crear un Turno
1. Ingresa el nombre del cliente en el campo de texto
2. Haz clic en el botón **"Crear Turno"**
3. El turno aparecerá en la lista automáticamente

### Editar un Turno
1. Haz clic en el botón **"Editar"** junto al turno que deseas modificar
2. El formulario se llenará con el nombre actual
3. Modifica el nombre
4. Haz clic en **"Actualizar Turno"**

### Eliminar un Turno
1. Haz clic en el botón **"Borrar"** junto al turno que deseas eliminar
2. Confirma la acción en el diálogo que aparece
3. El turno se eliminará de la lista

## 🔌 API REST Endpoints

La aplicación expone los siguientes endpoints:

### GET /turnos
Obtiene todos los turnos

**Respuesta:**
```json
{
  "total": 2,
  "turnos": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "nombre": "Juan Pérez",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### POST /turnos
Crea un nuevo turno

**Body:**
```json
{
  "nombre": "María García"
}
```

**Respuesta:**
```json
{
  "mensaje": "Turno creado exitosamente",
  "turno": {
    "_id": "507f1f77bcf86cd799439012",
    "nombre": "María García",
    "createdAt": "2024-01-15T10:35:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

### PUT /turnos/:id
Actualiza un turno existente

**Body:**
```json
{
  "nombre": "María García Rodríguez"
}
```

**Respuesta:**
```json
{
  "mensaje": "Turno actualizado exitosamente",
  "turno": {
    "_id": "507f1f77bcf86cd799439012",
    "nombre": "María García Rodríguez",
    "createdAt": "2024-01-15T10:35:00.000Z",
    "updatedAt": "2024-01-15T10:40:00.000Z"
  }
}
```

### DELETE /turnos/:id
Elimina un turno

**Respuesta:**
```json
{
  "mensaje": "Turno eliminado exitosamente",
  "turno": {
    "_id": "507f1f77bcf86cd799439012",
    "nombre": "María García Rodríguez"
  }
}
```

## 🎨 Características del Diseño

- **Tema Oscuro Premium**: Colores vibrantes con gradientes modernos
- **Glassmorphism**: Efectos de vidrio esmerilado en tarjetas
- **Animaciones Suaves**: Transiciones fluidas en todas las interacciones
- **Micro-interacciones**: Efectos hover y feedback visual
- **Responsive Design**: Adaptable a móviles, tablets y escritorio
- **Tipografía Moderna**: Uso de la fuente Inter para mejor legibilidad

## 🔧 Solución de Problemas

### Error: "Cannot connect to MongoDB"

**Solución:**
- Verifica que MongoDB esté corriendo
- Comprueba que el puerto 27017 esté disponible
- Si usas MongoDB Atlas, verifica tu connection string

### Error: "Port 3000 already in use"

**Solución:**
- Cambia el puerto en `server.js` (línea 7):
  ```javascript
  const PORT = 3001; // o cualquier otro puerto disponible
  ```

### La aplicación no carga en el navegador

**Solución:**
- Verifica que el servidor esté corriendo (`npm start`)
- Comprueba la consola del navegador para errores
- Asegúrate de estar accediendo a `http://localhost:3000`

## 📝 Notas Importantes

- La base de datos se crea automáticamente al iniciar el servidor
- Los datos persisten en MongoDB incluso después de reiniciar el servidor
- El campo `nombre` es obligatorio y debe tener al menos 2 caracteres
- Las notificaciones desaparecen automáticamente después de 3 segundos

## 🚀 Próximas Mejoras (Opcional)

- [ ] Agregar autenticación de usuarios
- [ ] Implementar búsqueda y filtrado de turnos
- [ ] Agregar campos adicionales (teléfono, email, fecha/hora)
- [ ] Exportar turnos a PDF o Excel
- [ ] Implementar paginación para listas grandes
- [ ] Agregar modo claro/oscuro toggle

## 📄 Licencia

ISC

## 👨‍💻 Autor

Desarrollado como proyecto de demostración CRUD con el stack MERN (MongoDB, Express, React/Vanilla JS, Node.js)

---

**¡Disfruta gestionando tus turnos! 🎉**
