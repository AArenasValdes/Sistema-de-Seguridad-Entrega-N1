import { Router } from 'express';
import passport from 'passport';
import '../passport/local.js';  // asegura registrar estrategias Local
import '../passport/jwt.js';    // asegura registrar estrategias JWT
import { signToken } from '../utils/jwt.js';

export const sessionsRouter = Router();

sessionsRouter.post('/register',
  passport.authenticate('register', { session: false }),
  (req, res) => {
    const { password, ...safe } = req.user.toObject();
    res.status(201).json({ status: 'ok', user: safe });
  }
);

sessionsRouter.post('/login',
  passport.authenticate('login', { session: false }),
  (req, res) => {
    const u = req.user;
    const token = signToken({ uid: u._id.toString(), role: u.role, email: u.email });
    res.json({ status: 'ok', token });
  }
);

sessionsRouter.get('/current',
  passport.authenticate('current', { session: false }),
  (req, res) => {
    const { password, ...safe } = req.user; // viene del strategy
    res.json({ status: 'ok', user: safe });
  }
);
