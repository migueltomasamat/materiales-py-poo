---
hide:
  - navigation
---

# UD3 · Gestión de ficheros, objeto File, JSON y serialización de objetos

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA3](../../guia/resultados-aprendizaje/ra3.md)** (*Gestiona y maneja la creación de ficheros usando código Python.*, **20 %** del módulo) cubriendo `CE3a`–`CE3e`.

---

## 1. Apertura, métodos y propiedades del objeto File

El acceso a ficheros en Python se realiza con `open()` (o `pathlib.Path.open()`) dentro de un bloque **`with`**, que garantiza el cierre automático incluso ante excepciones. El **objeto File** expone métodos de lectura/escritura (`read`, `readline`, `readlines`, `write`, `writelines`, `seek`, `tell`, iteración línea a línea) y propiedades de inspección (`name`, `mode`, `encoding`, `closed`).

<iframe class="anatomy-embed" src="../../assets/ud03/objeto-file-pathlib.html" loading="lazy"></iframe>

## 2. Tratamiento de ficheros JSON y conversión de objetos a cadenas

El formato **JSON** (`json.load`, `json.dump`, `json.loads`, `json.dumps`) es el estándar seguro e interoperable para persistir estructuras y convertir **objetos POO a cadenas** (`__str__`, `__repr__`, `dataclasses.asdict` o métodos `to_dict`/`from_dict`), evitando los riesgos de seguridad de `pickle` con datos no confiables.

<iframe class="anatomy-embed" src="../../assets/ud03/serializacion-json-poo.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD3](../../ejercicios/ud03.md)
  - [Ejercicio 1 · Repositorio de objetos POO en texto y JSON con objeto File](../../ejercicios/ud03.md#ex1-ficheros-propiedades-json-objetos) (`CE3a`, `CE3b`, `CE3c`, `CE3d`, `CE3e`)
- **Manual complementario:** [Arquitectura en capas en Python: POO, JSON, SQLite y Web segura](../../recursos/manuales/poo-ficheros-sqlite-web.md)
- **Vídeo recomendado:** [UD3 · Gestión de ficheros, objeto File, JSON y serialización de objetos](../../recursos/videos.md#ud03-video)
