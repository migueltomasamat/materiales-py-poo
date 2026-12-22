# Arquitectura en capas en Python: POO, JSON, SQLite y Web segura

## Estructura de paquete Python profesional

```text
gestor_app/
├── pyproject.toml
├── src/gestor_app/
│   ├── __init__.py
│   ├── domain.py       # Clases, herencia, polimorfismo y propiedades
│   ├── storage.py      # Ficheros JSON y repositorio SQLite parametrizado
│   └── web.py          # Interfaz web segura (auto-escape + validación)
└── tests/
    └── test_domain.py  # Pruebas unitarias e integración con pytest
```

## Consulta SQL segura (siempre parametrizada)

```python
import sqlite3
with sqlite3.connect("app.db") as conn:
    conn.execute("INSERT INTO tareas(titulo, estado) VALUES (?, ?)", (titulo, "pendiente"))
```

[&larr; Volver a Manuales prácticos](index.md)
