// Importar dependencias
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Inicializar la aplicación Express
const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Permitir peticiones desde el frontend
app.use(express.json()); // Parsear JSON en el body de las peticiones
app.use(express.static('.')); // Servir archivos estáticos (HTML, CSS, JS)

// Conexión a MongoDB
// IMPORTANTE: Asegúrate de tener MongoDB corriendo localmente en el puerto 27017
// O cambia la URL de conexión según tu configuración
mongoose.connect('mongodb://localhost:27017/gestion-turnos', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Conectado a MongoDB'))
.catch(err => console.error('❌ Error al conectar a MongoDB:', err));

// Definir el Schema y Modelo de Turno
const turnoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true, // Eliminar espacios en blanco al inicio y final
    minlength: [2, 'El nombre debe tener al menos 2 caracteres']
  }
}, {
  timestamps: true // Agregar createdAt y updatedAt automáticamente
});

const Turno = mongoose.model('Turno', turnoSchema);

// ==================== RUTAS DE LA API ====================

// CREATE - Crear un nuevo turno
// POST /turnos
app.post('/turnos', async (req, res) => {
  try {
    const { nombre } = req.body;
    
    // Validar que el nombre existe
    if (!nombre || nombre.trim() === '') {
      return res.status(400).json({ 
        error: 'El nombre es obligatorio' 
      });
    }

    // Crear el nuevo turno
    const nuevoTurno = new Turno({ nombre: nombre.trim() });
    await nuevoTurno.save();
    
    res.status(201).json({
      mensaje: 'Turno creado exitosamente',
      turno: nuevoTurno
    });
  } catch (error) {
    console.error('Error al crear turno:', error);
    res.status(500).json({ 
      error: 'Error al crear el turno',
      detalles: error.message 
    });
  }
});

// READ - Obtener todos los turnos
// GET /turnos
app.get('/turnos', async (req, res) => {
  try {
    // Obtener todos los turnos ordenados por fecha de creación (más recientes primero)
    const turnos = await Turno.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      total: turnos.length,
      turnos: turnos
    });
  } catch (error) {
    console.error('Error al obtener turnos:', error);
    res.status(500).json({ 
      error: 'Error al obtener los turnos',
      detalles: error.message 
    });
  }
});

// UPDATE - Actualizar un turno por ID
// PUT /turnos/:id
app.put('/turnos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;

    // Validar que el nombre existe
    if (!nombre || nombre.trim() === '') {
      return res.status(400).json({ 
        error: 'El nombre es obligatorio' 
      });
    }

    // Buscar y actualizar el turno
    const turnoActualizado = await Turno.findByIdAndUpdate(
      id,
      { nombre: nombre.trim() },
      { 
        new: true, // Devolver el documento actualizado
        runValidators: true // Ejecutar validaciones del schema
      }
    );

    // Verificar si el turno existe
    if (!turnoActualizado) {
      return res.status(404).json({ 
        error: 'Turno no encontrado' 
      });
    }

    res.status(200).json({
      mensaje: 'Turno actualizado exitosamente',
      turno: turnoActualizado
    });
  } catch (error) {
    console.error('Error al actualizar turno:', error);
    res.status(500).json({ 
      error: 'Error al actualizar el turno',
      detalles: error.message 
    });
  }
});

// DELETE - Eliminar un turno por ID
// DELETE /turnos/:id
app.delete('/turnos/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Buscar y eliminar el turno
    const turnoEliminado = await Turno.findByIdAndDelete(id);

    // Verificar si el turno existe
    if (!turnoEliminado) {
      return res.status(404).json({ 
        error: 'Turno no encontrado' 
      });
    }

    res.status(200).json({
      mensaje: 'Turno eliminado exitosamente',
      turno: turnoEliminado
    });
  } catch (error) {
    console.error('Error al eliminar turno:', error);
    res.status(500).json({ 
      error: 'Error al eliminar el turno',
      detalles: error.message 
    });
  }
});

// Ruta raíz para verificar que el servidor está funcionando
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
  console.log(` Base de datos: gestion-turnos`);
});
