# AguaFix Front

Front web para que la ciudadanía reporte fugas de agua y consulte los reportes existentes.

Construido con React + Vite + TypeScript. Se publica como sitio estático en `http://<hostname-noip>/app/` y consume la API en el mismo dominio mediante rutas relativas.

## Funcionalidades

- Registro de usuarios.
- Inicio y cierre de sesión.
- Creación de reportes con foto (subida a S3 a través de la API).
- Lista de reportes con imagen, severidad, fecha y estado.
- Lista de usuarios registrados.

## Desarrollo local

```bash
npm install
cp .env.example .env.local
```

Edita `.env.local` según el caso:

```env
# Contra la API desplegada en el dominio
VITE_API_URL=http://aguafix-equipo1.ddns.net

# O contra una API local
VITE_API_URL=http://127.0.0.1:3000
```

Luego:

```bash
npm run dev
```

Abre `http://localhost:5173/app/`.

## Build de producción

```bash
npm run build
```

El resultado queda en `dist/`. Vite genera las rutas con el prefijo `/app/`.

## Despliegue automático

Workflow: `.github/workflows/deploy.yml`

En cada push a `main`:

1. Instala dependencias con `npm ci`.
2. Compila con `npm run build`.
3. Copia `dist/` a `/var/www/aguafix/app` en la EC2 usando SSH/SCP.

Secretos requeridos en el repositorio:

- `EC2_HOST` (hostname de No-IP o IP elástica)
- `EC2_SSH_KEY` (llave privada SSH completa)

El usuario SSH es `ubuntu`.

## URL de producción

- Front: `http://<hostname-noip>/app/`
- API: `http://<hostname-noip>/`

## Endpoints que consume

| Método | Ruta | Uso |
|---|---|---|
| `POST` | `/auth/register` | Registro |
| `POST` | `/auth/login` | Inicio de sesión |
| `GET` | `/reports` | Lista de reportes |
| `POST` | `/reports` | Crear reporte con imagen |
| `GET` | `/user` | Lista de usuarios |

## Notas

- En producción `VITE_API_URL` puede quedar vacío porque el front y la API comparten dominio.
- No se commitea ningún `.env` con credenciales.
- El front no apunta a `localhost` en producción.
