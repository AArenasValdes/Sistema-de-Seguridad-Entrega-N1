# Entrega N°1 — Ecommerce (Usuarios + JWT)

Implementación de CRUD de usuarios + Autenticación/Autorización con Passport (Local + JWT) y `/api/sessions/current`.

## 🚀 Requisitos
- Node 18+
- MongoDB (local en `mongodb://127.0.0.1:27017/ecommerce`) o cadena Atlas
- Variables de entorno en `.env`:
  ```env
  MONGO_URL=mongodb://127.0.0.1:27017/ecommerce
  JWT_SECRET=super-secreto
  PORT=3000