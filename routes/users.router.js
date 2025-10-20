import { Router } from 'express';
import passport from 'passport';
import { UserModel } from '../models/user.model.js';
import { hashPassword } from '../utils/bcrypt.js';
import '../passport/jwt.js';

const requireAuth = passport.authenticate('jwt', { session: false });
const requireRole = role => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'No autenticado' });
  if (req.user.role !== role) return res.status(403).json({ error: 'No autorizado' });
  next();
};

export const usersRouter = Router();

usersRouter.get('/',
  requireAuth, requireRole('admin'),
  async (_req, res) => {
    const users = await UserModel.find().select('-password').lean();
    res.json({ status: 'ok', users });
  }
);

usersRouter.get('/:id',
  requireAuth, requireRole('admin'),
  async (req, res) => {
    const user = await UserModel.findById(req.params.id).select('-password').lean();
    if (!user) return res.status(404).json({ error: 'No encontrado' });
    res.json({ status: 'ok', user });
  }
);

usersRouter.post('/',
  requireAuth, requireRole('admin'),
  async (req, res) => {
    const { first_name, last_name, email, age, password, cart, role } = req.body;
    const exists = await UserModel.findOne({ email });
    if (exists) return res.status(409).json({ error: 'Email ya registrado' });
    const user = await UserModel.create({
      first_name, last_name, email, age,
      password: hashPassword(password),
      cart: cart ?? null,
      role: role ?? 'user'
    });
    const { password: _p, ...safe } = user.toObject();
    res.status(201).json({ status: 'ok', user: safe });
  }
);

usersRouter.put('/:id',
  requireAuth, requireRole('admin'),
  async (req, res) => {
    const data = { ...req.body };
    if (data.password) data.password = hashPassword(data.password);
    const user = await UserModel.findByIdAndUpdate(req.params.id, data, { new: true })
      .select('-password').lean();
    if (!user) return res.status(404).json({ error: 'No encontrado' });
    res.json({ status: 'ok', user });
  }
);

usersRouter.delete('/:id',
  requireAuth, requireRole('admin'),
  async (req, res) => {
    const deleted = await UserModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'No encontrado' });
    res.json({ status: 'ok', message: 'Usuario eliminado' });
  }
);