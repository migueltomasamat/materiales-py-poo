---
hide:
  - navigation
---

# UD4 · Bases de datos, aplicaciones web en Python y seguridad web

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA4](../../guia/resultados-aprendizaje/ra4.md)** (*Conecta y gestiona bases de datos partiendo de entradas de datos desde aplicaciones Web.*, **20 %** del módulo) cubriendo `CE4a`–`CE4i`.

---

## 1. Conexión, creación y gestión de bases de datos en Python

El módulo estándar **`sqlite3`** (y conectores equivalentes DB-API 2.0 para PostgreSQL/MariaDB) permite crear bases de datos, definir tablas, consultar (`SELECT`), insertar registros y **eliminar o insertar en bloque** (`executemany`) de forma transaccional usando `with sqlite3.connect(...) as conn:`.

<iframe class="anatomy-embed" src="../../assets/ud04/bd-sqlite-web-python.html" loading="lazy"></iframe>

## 2. Interfaz web conectada a BD y seguridad web mínima

Mediante **Flask** o **FastAPI** se expone una interfaz web HTML que lista registros y permite dar de alta o eliminar entradas desde formularios. Todo desarrollo web profesional en Python debe cumplir y verificar **requisitos mínimos de seguridad**:

- **Consultas SQL parametrizadas** (`?` / ORM) contra *SQL Injection*.
- **Escape automático de plantillas** (Jinja2) y **CSP** contra *XSS*.
- **Validación en servidor**, **protección CSRF**, `debug=False` en producción y pruebas de verificación explícitas.

<iframe class="anatomy-embed" src="../../assets/ud04/checklist-seguridad-web-py.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD4](../../ejercicios/ud04.md)
  - [Ejercicio 1 · Creación y gestión CRUD + borrado en bloque con `sqlite3`](../../ejercicios/ud04.md#ex1-crud-sqlite-bloque) (`CE4a`, `CE4b`, `CE4c`, `CE4d`, `CE4e`)
  - [Ejercicio 2 · Aplicación web Python conectada a BD y verificación de seguridad](../../ejercicios/ud04.md#ex2-web-formulario-bd-seguridad) (`CE4f`, `CE4g`, `CE4h`, `CE4i`)
- **Manual complementario:** [Arquitectura en capas en Python: POO, JSON, SQLite y Web segura](../../recursos/manuales/poo-ficheros-sqlite-web.md)
- **Vídeo recomendado:** [UD4 · Bases de datos, aplicaciones web en Python y seguridad web](../../recursos/videos.md#ud04-video)
