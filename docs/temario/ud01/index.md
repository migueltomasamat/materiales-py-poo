---
hide:
  - navigation
---

# UD1 · Fundamentos de la Programación Orientada a Objetos en Python

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA1](../../guia/resultados-aprendizaje/ra1.md)** (*Caracteriza la programación orientada a objetos organizándolos y relacionándolos con el código para manejarlos.*, **20 %** del módulo) cubriendo `CE1a`–`CE1h`.

---

## 1. Clases, objetos, atributos, constructores y destructores

La **Programación Orientada a Objetos (POO)** modela el software como un conjunto de **objetos** que encapsulan estado (**atributos**) y comportamiento (**métodos**) definidos por una **clase**. El **constructor** (`__init__`) garantiza que cada instancia nazca en un estado consistente, mientras que el **destructor** (`__del__`) se invoca al liberarse el objeto (siendo preferible el protocolo de gestor de contexto `__enter__`/`__exit__` para cerrar recursos determinísticamente).

<iframe class="anatomy-embed" src="../../assets/ud01/anatomia-clase-python.html" loading="lazy"></iframe>

## 2. Tipos de métodos y ortogonalidad

Python distingue **métodos de instancia** (`self`), **métodos de clase** (`@classmethod` con `cls`, ideales para fábricas), **métodos estáticos** (`@staticmethod`) y **propiedades** (`@property`). Diseñar métodos con **ortogonalidad** —independientes entre sí, sin efectos colaterales cruzados y separando consultas de mutaciones— garantiza clases limpias y fáciles de evolucionar.

<iframe class="anatomy-embed" src="../../assets/ud01/ortogonalidad-tipos-metodos.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD1](../../ejercicios/ud01.md)
  - [Ejercicio 1 · Modelado de clase completa: constructor, tipos de método y ortogonalidad](../../ejercicios/ud01.md#ex1-clase-metodos-ortogonalidad) (`CE1a`, `CE1b`, `CE1c`, `CE1d`, `CE1e`, `CE1f`, `CE1g`, `CE1h`)
- **Manual complementario:** [Arquitectura en capas en Python: POO, JSON, SQLite y Web segura](../../recursos/manuales/poo-ficheros-sqlite-web.md)
- **Vídeo recomendado:** [UD1 · Fundamentos de la Programación Orientada a Objetos en Python](../../recursos/videos.md#ud01-video)
