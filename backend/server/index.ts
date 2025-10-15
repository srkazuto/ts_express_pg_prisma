import cors from 'cors';
import express from 'express';
import { PORT } from '../server/config/settings';
import userRoutes from '../server/router/users.routes';
import productRoutes from '../server/router/products.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);
app.use('/products', productRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
