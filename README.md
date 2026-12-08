# Proyecto Final Integrador

API REST desarrollada con Node.js y Express para consultar y administrar productos almacenados en Firebase Firestore. La API incluye autenticación mediante JSON Web Token (JWT) para proteger las operaciones de creación y eliminación.

## Tecnologías

- Node.js
- Express 5
- Firebase / Cloud Firestore
- JSON Web Token (`jsonwebtoken`)
- CORS
- Dotenv
- Nodemon para desarrollo

## Requisitos

- Node.js 18 o superior
- Un proyecto de Firebase con Cloud Firestore habilitado
- Credenciales de configuración de Firebase

## Instalación

1. Clonar o descargar el proyecto.
2. Abrir una terminal en la carpeta del proyecto.
3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

   ```env
   apiKey=TU_API_KEY
   authDomain=TU_AUTH_DOMAIN
   storageBucket=TU_STORAGE_BUCKET
   appId=TU_APP_ID
   JWT_SECRET_KEY=TU_CLAVE_SECRETA
   ```

   No subir el archivo `.env` al repositorio. Las variables deben corresponder a la configuración del proyecto de Firebase utilizado.

## Ejecución

### Producción

```bash
npm start
```

### Desarrollo

```bash
npm run dev
```

El servidor queda disponible en:

```text
http://localhost:3000
```

## Autenticación

Para obtener un token JWT, realizar una solicitud `POST` a `/auth/login` con las credenciales configuradas actualmente en el controlador:

```http
POST http://localhost:3000/auth/login
Content-Type: application/json
```

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

Respuesta exitosa:

```json
{
  "token": "TOKEN_JWT"
}
```

En un entorno real se recomienda reemplazar estas credenciales de ejemplo por usuarios almacenados de forma segura y nunca conservar contraseñas en texto plano.

## Endpoints

### Login

| Método | Ruta | Descripción | Autenticación |
| --- | --- | --- | --- |
| `POST` | `/auth/login` | Inicia sesión y genera un token JWT | No |

### Productos

| Método | Ruta | Descripción | Autenticación |
| --- | --- | --- | --- |
| `GET` | `/api/products` | Obtiene todos los productos | No |
| `GET` | `/api/products?category=valor` | Filtra productos por el campo `categoria` | No |
| `GET` | `/api/products/:id` | Obtiene un producto por su ID de Firestore | No |
| `POST` | `/api/products/create` | Crea un producto | Sí |
| `DELETE` | `/api/products/:id` | Elimina un producto por su ID | Sí |

Para los endpoints protegidos, enviar el token obtenido en el encabezado:

```http
Authorization: Bearer TOKEN_JWT
```

### Ejemplo de creación

```http
POST http://localhost:3000/api/products/create
Content-Type: application/json
Authorization: Bearer TOKEN_JWT
```

El cuerpo puede contener los campos definidos para los documentos de la colección `products`, por ejemplo:

```json
{
  "nombre": "Producto de ejemplo",
  "categoria": "tecnologia",
  "precio": 1500
}
```

## Estructura del proyecto

```text
ProyectoFinalIntegrador/
├── index.js                         # Configuración y arranque del servidor
├── package.json                     # Scripts y dependencias
├── .env                             # Variables de entorno (no versionar)
└── src/
    ├── controllers/                 # Lógica de las solicitudes HTTP
    ├── data/                        # Inicialización de Firebase y Firestore
    ├── middlewares/                 # Middleware de autenticación JWT
    ├── models/                      # Acceso a la colección products
    ├── routes/                      # Definición de rutas
    ├── services/                    # Lógica de negocio
    └── utils/                       # Generación de tokens
```

## Respuestas y errores

- `200`: solicitud procesada correctamente.
- `401`: credenciales inválidas o token ausente.
- `403`: token inválido o expirado.
- `404`: recurso o producto no encontrado.
- `500`: error interno del servidor o de Firestore.

## Scripts disponibles

| Comando | Uso |
| --- | --- |
| `npm start` | Inicia el servidor con Node.js |
| `npm run dev` | Inicia el servidor con Nodemon |
| `npm test` | Actualmente no hay pruebas automatizadas configuradas |

