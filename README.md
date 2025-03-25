# Hackablock

Hackablock es una aplicación **fullstack** desarrollada con:

- **Backend:** Node.js + Express
- **Frontend:** React

El proyecto está dividido en dos carpetas principales: `backend/` y `frontend/`.

---

## Requisitos

- Node.js v16.x
- NPM

Puedes verificar tu versión con:

```bash
node -v
npm -v
```

---

## Instalación del proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/LeonarEQ/proyecto-hackablock.git
cd proyecto-hackablock
```

### 2. Instalar dependencias en ambas partes

#### Backend

```bash
cd backend
npm install --force
```

#### Frontend

```bash
cd ../frontend
npm install --force
```

---

## Cómo ejecutar el proyecto

### 1. Levantar el backend

Desde la carpeta `backend`:

```bash
cd backend
node app.js
```

Esto iniciará el servidor Express (por defecto en el puerto `3036`).

> Asegurate de haber creado tu archivo `.env` en `backend/`.

### 2. Levantar el frontend

En una nueva terminal, desde la carpeta `frontend`:

```bash
cd frontend
npm start
```

Esto abrirá la aplicación React automáticamente en tu navegador, normalmente en:

```
http://localhost:3000
```

---

## Variables de entorno

En la carpeta `backend`, creá un archivo `.env` con el siguiente contenido:

```env
VARIABLE1=foo
VARIABLE2=bar
VARIABLE3=baz
PORT=3036
DATABASE_HOST=localhost
DATABASE_NAME=hackablock
DATABASE_USER=admin_hackablock
DATABASE_PASSWORD=12345
JWT_SECRET=mySuperSecret
```


---

## Estructura del proyecto

```
hackablock/
├── backend/            
│   ├── app.js
│   ├── .env
│   └── ...
├── frontend/            
│   ├── src/
│   └── ...
├── .gitignore
├── README.md
```

---

## Base de datos

El script SQL necesario para crear la base de datos, tablas y registros está incluido en el proyecto. Puedes encontrarlo en la ruta:

backend/database/database_script.sql


Incluye:

- Creación de la base de datos `hackablock`
- Usuario `admin_hackablock` con contraseña `12345`
- Tablas `usuarios` y `cursos` con datos precargados

Solo necesitas ejecutarlo desde tu gestor MySQL o desde consola con permisos de root.


## Tecnologías

- React
- Node.js
- Express
- JWT
- MySQL (o tu base de datos configurada)
- Dotenv

---

## Autor

Creado por [LeonarEQ](https://github.com/LeonarEQ)
