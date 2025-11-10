const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users.controller');
const { authenticateToken } = require('../middleware/auth');
const { requireRole } = require('../middleware/requireRole');

// Ruta temporal para actualizar usuario específico sin requerir admin
router.patch('/promote-user', authenticateToken, async (req, res) => {
  try {
    // Solo permitir para el usuario con ID 2 (camiloalegriabarra@gmail.com)
    if (req.user.id !== 2) {
      return res.status(403).json({ error: 'Acceso denegado' });
    }

    const { role } = req.body;
    if (role !== 'admin' && role !== 'user') {
      return res.status(400).json({ error: 'Rol inválido' });
    }

    // Actualizar usando Supabase
    const { supabase } = require('../config/database');
    const { error } = await supabase
      .from('users')
      .update({ role: role })
      .eq('id', req.user.id);

    if (error) {
      console.error('Error actualizando usuario:', error);
      return res.status(500).json({ error: 'Error actualizando usuario' });
    }

    res.json({
      success: true,
      message: `Rol actualizado a ${role}`,
      user: { ...req.user, role }
    });

  } catch (error) {
    console.error('Error en ruta temporal:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Todas las rutas requieren autenticación y rol admin
router.use(authenticateToken, requireRole('admin'));

// Obtener todos los usuarios
router.get('/', usersController.getAllUsers);

// Obtener estadísticas de usuarios
router.get('/stats', usersController.getUserStats);

// Obtener un usuario por ID
router.get('/:id', usersController.getUserById);

// Actualizar usuario
router.put('/:id', usersController.updateUser);

// Eliminar usuario
router.delete('/:id', usersController.deleteUser);

module.exports = router;
