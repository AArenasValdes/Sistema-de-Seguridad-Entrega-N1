// passport/local.js
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { UserModel } from '../models/user.model.js';
import { hashPassword, comparePassword } from '../utils/bcrypt.js';

// REGISTER
passport.use('register', new LocalStrategy(
  { usernameField: 'email', passwordField: 'password', passReqToCallback: true, session: false },
  async (req, email, password, done) => {
    try {
      const exists = await UserModel.findOne({ email });
      if (exists) return done(null, false, { message: 'Email ya registrado' });

      const { first_name, last_name, age, cart, role } = req.body;
      const hashed = hashPassword(password); // ✅ sync

      const user = await UserModel.create({
        first_name,
        last_name,
        email,
        age,
        cart: cart ?? null,
        role: role ?? 'user',
        password: hashed
      });

      return done(null, user);
    } catch (e) {
      return done(e);
    }
  }
));

// LOGIN
passport.use('login', new LocalStrategy(
  { usernameField: 'email', passwordField: 'password', session: false },
  async (email, password, done) => {
    try {
      const user = await UserModel.findOne({ email });
      if (!user) return done(null, false, { message: 'Credenciales inválidas' });

      const ok = comparePassword(password, user.password);
      if (!ok) return done(null, false, { message: 'Credenciales inválidas' });

      return done(null, user);
    } catch (e) {
      return done(e);
    }
  }
));

export default passport; // opcional
