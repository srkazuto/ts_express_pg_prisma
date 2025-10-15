import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// GET all products
router.get('/', async (req: Request, res: Response) => {
  try {
    const products = await prisma.products.findMany();
        // Mapear campos para frontend
    const formattedProducts = products.map(p => ({
      id: p.id,
      name: p.name,
      price: p.price,
      stock: p.quantity,    // <- quantity en DB se llama stock en frontend
      category: p.category,
      isActive: p.isActive,
      imageUrl: p.imageUrl
    }));

    res.json(formattedProducts);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener productos' });
  }
});

// GET product by ID
router.get('/:id', async (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  try {
    const product = await prisma.products.findUnique({ where: { id: Number(id) } });
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });

      const formattedProduct = {
      ...product,
      stock: product.quantity
    };
    res.json(formattedProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener producto' });
  }
});

// CREATE product
router.post('/', async (req: Request<{}, {}, any>, res: Response) => {
  const { name, brand, quantity, price, category, isActive, imageUrl } = req.body;

  try {
    const exists = await prisma.products.findFirst({ where: { name } });
    if (exists) return res.status(400).json({ message: 'Producto con mismo nombre ya existe' });

    const newProduct = await prisma.products.create({
      data: { name, brand, quantity, price, category, isActive, imageUrl }
    });

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear producto' });
  }
});

// UPDATE product
router.put('/:id', async (req: Request<{ id: string }, {}, any>, res: Response) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updated = await prisma.products.update({ where: { id: Number(id) }, data });
    res.json(updated);
  } catch {
    res.status(404).json({ message: 'Producto no encontrado' });
  }
});

// DELETE product
router.delete('/:id', async (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  try {
    const deleted = await prisma.products.delete({ where: { id: Number(id) } });
    res.json(deleted);
  } catch {
    res.status(404).json({ message: 'Producto no encontrado' });
  }
});

export default router;
