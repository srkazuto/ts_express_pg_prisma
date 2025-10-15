import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Tipos locales opcionales (para claridad)
type UserBody = { name: string; email: string; password: string };

// GET all users
router.get('/', async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuarios' });
  }
});

// GET user by ID
router.get('/:id', async (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({ where: { id: Number(id) } });
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuario' });
  }
});

// LOGIN
router.post('/login', async (req: Request<{}, {}, { email: string; password: string }>, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    if (user.password !== password) return res.status(401).json({ message: 'Contraseña incorrecta' });
    res.json({ message: 'Login exitoso', user });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : 'Error desconocido';
    res.status(500).json({ message: 'No se pudo iniciar sesión', error: errMsg });
  }
});

// CREATE user
router.post('/', async (req: Request<{}, {}, UserBody>, res: Response) => {
  const { name, email, password } = req.body;
  try {
    const newUser = await prisma.user.create({ data: { name, email, password } });
    res.status(201).json(newUser);
  } catch (err: unknown) {
    const errMessage = err instanceof Error ? err.message : 'Error desconocido';
    res.status(400).json({ message: 'No se pudo crear el usuario', error: errMessage });
  }
});

// UPDATE user
router.put('/:id', async (req: Request<{ id: string }, {}, UserBody>, res: Response) => {
  const { id } = req.params;
  const { name, email, password } = req.body;
  try {
    const updatedUser = await prisma.user.update({
      where: { id: Number(id) },
      data: { name, email, password }
    });
    res.json(updatedUser);
  } catch {
    res.status(404).json({ message: 'Usuario no encontrado' });
  }
});

// DELETE user
router.delete('/:id', async (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  try {
    const deletedUser = await prisma.user.delete({ where: { id: Number(id) } });
    res.json(deletedUser);
  } catch {
    res.status(404).json({ message: 'Usuario no encontrado' });
  }
});

export default router;
