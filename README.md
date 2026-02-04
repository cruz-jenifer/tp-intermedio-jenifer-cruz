# 🏨 Backend Sistema de Reservas Hotel

Trabajo Práctico Intermedio - Backend.
API RESTful desarrollada con **Node.js, Express, TypeScript y MySQL**. Implementa una arquitectura MVC sólida, autenticación vía JWT y manejo profesional de errores.

## 🚀 Características Principales (Feats)

* **Arquitectura MVC:** Separación clara de responsabilidades (Controladores, Servicios, Modelos).
* **Autenticación Segura (Feat 3/4):** Registro y Login con hasheo de contraseñas (`bcrypt`) y generación de tokens (`jsonwebtoken`).
* **Entidad Protegida (Feat 5):** Sistema de Reservas donde cada usuario solo puede ver y gestionar sus propios registros (Privacidad de datos garantizada).
* **Robustez (Feat 6):** Middleware de manejo de errores global (respuestas HTTP coherentes 400/500) y configuración CORS.
* **Infraestructura:** Contenerización de base de datos con Docker.

---

## 🛠️ Tecnologías

* **Runtime:** Node.js
* **Lenguaje:** TypeScript
* **Framework:** Express.js
* **Base de Datos:** MySQL (vía Docker)
* **ORM/Driver:** mysql2 (Pool de conexiones)
* **Seguridad:** bcrypt, jsonwebtoken, cors

---

## ⚙️ Instalación y Puesta en Marcha

Sigue estos pasos para levantar el proyecto en tu entorno local:

### 1. Clonar y preparar dependencias
```bash
# Instalar las librerías necesarias
npm install
```
### 2. Configurar Variables de Entorno
Crea un archivo `.env` basado en el ejemplo proporcionado:

```bash
cp .env.example .env
```
# 3. Levantar la Base de Datos (Docker)
El proyecto incluye un archivo `docker-compose.yml` para iniciar MySQL automáticamente.

`docker compose up -d`

Esto levantará un contenedor con MySQL en el puerto 3306.

# 4. Iniciar el Servidor

`npm run dev`  # Modo Desarrollo (con recarga automática)

La API estará disponible en: http://localhost:3000

---

## 🔌 Documentación de la API (Endpoints)
Puedes importar la colección de pruebas en **Postman** o **Thunder Client** para probar los flujos.

### 🔐 Autenticación (Público)
| Método | Endpoint                    | Descripción                  | Body Requerido (JSON)                                                                  |
|--------|-----------------------------|------------------------------|-----------------------------------------------------------------------------------------|
| POST   | `/api/auth/register`        | Registrar nuevo usuario      | `{ "firstName": "Ana", "lastName": "Perez", "email": "ana@mail.com", "password": "123" }` |
| POST   | `/api/auth/login`           | Iniciar sesión               | `{ "email": "ana@mail.com", "password": "123" }`                                         |

### 🏨 Reservas (Protegido)
**Requiere Header:** `Authorization: Bearer <TU_TOKEN_JWT>`

| Método | Endpoint                | Descripción           | Body Requerido (JSON)                                                                          |
|--------|-------------------------|-----------------------|-------------------------------------------------------------------------------------------------|
| GET    | `/api/reservas`         | Ver MIS reservas      | N/A                                                                                             |
| POST   | `/api/reservas`         | Crear nueva reserva   | `{ "fechaEntrada": "2024-12-01", "fechaSalida": "2024-12-10", "habitacionId": 101, "hotelId": 1 }` |
| DELETE | `/api/reservas/:id`     | Cancelar mi reserva   | N/A                                                                                             |

---

## 📁 Estructura del ProyectoTP-INTERMEDIO-JENIFER-CRUZ/
```bash
TP-INTERMEDIO-JENIFER-CRUZ/
├── src/
│   ├── controllers/      # Lógica de endpoints
│   ├── models/           # Modelos de datos
│   ├── services/         # Lógica de negocio
│   ├── routes/           # Definición de rutas
│   ├── middlewares/      # Middlewares (auth, errores)
│   ├── config/           # Configuraciones (DB)
│   └── types/            # Tipos TypeScript personalizados
├── mysql-data/           # Volumen de datos MySQL (Docker)
├── docker-compose.yml    # Configuración Docker
├── .env.example          # Variables de entorno ejemplo
└── package.json          # Dependencias y scripts
```
---

## 🧪 Testing
Para ejecutar pruebas (si están implementadas):

`npm test`

---

## 📄 Licencia
Este proyecto es parte de un trabajo práctico académico de la UTN.