// passport/jwt.js
import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { UserModel } from '../models/user.model.js';

const jwtExtractor = ExtractJwt.fromAuthHeaderAsBearerToken();
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

passport.use('jwt', new JwtStrategy(
  { jwtFromRequest: jwtExtractor, secretOrKey: JWT_SECRET },
  async (payload, done) => {
    try {
      const user = await UserModel.findById(payload.uid).lean();
      if (!user) return done(null, false, { message: 'Token válido, usuario no existe' });
      return done(null, user);
    } catch (e) {
      return done(e, false);
    }
  }
));

passport.use('current', new JwtStrategy(
  { jwtFromRequest: jwtExtractor, secretOrKey: JWT_SECRET },
  async (payload, done) => {
    try {
      const user = await UserModel.findById(payload.uid).lean();
      if (!user) return done(null, false, { message: 'No autorizado' });
      return done(null, user);
    } catch (e) {
      return done(e, false);
    }
  }
));

export default passport; // opcional
