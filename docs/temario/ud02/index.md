---
hide:
  - navigation
---

# UD2 · Herencia, polimorfismo, encapsulación, módulos y paquetes

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA2](../../guia/resultados-aprendizaje/ra2.md)** (*Aplica la programación orientada a objetos para generar código eficiente y correctamente estructurado.*, **20 %** del módulo) cubriendo `CE2a`–`CE2h`.

---

## 1. Herencia, polimorfismo y encapsulación

La **herencia** permite crear nuevas clases a partir de una clase base reutilizable invocando `super().__init__()` para conservar su inicialización. El **polimorfismo** posibilita operar de forma uniforme sobre objetos de distintas clases que comparten interfaz (clases abstractas `abc.ABC` o *duck typing*), mientras la **encapsulación** (`_atributo`, `__atributo` y `@property`) protege las invariantes internas del objeto.

<iframe class="anatomy-embed" src="../../assets/ud02/herencia-polimorfismo-encapsulacion.html" loading="lazy"></iframe>

## 2. Módulos, paquetes y gestión del ciclo de vida

Para escalar proyectos reales, las clases se distribuyen en **módulos** (`.py`) y **paquetes** (directorios con `__init__.py`) evitando acoplamiento circular. En clases que gestionan recursos externos, los constructores (`__init__`) y destructores (`__del__`) se complementan con el protocolo de gestor de contexto (`with`).

<iframe class="anatomy-embed" src="../../assets/ud02/arquitectura-paquete-python.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD2](../../ejercicios/ud02.md)
  - [Ejercicio 1 · Paquete POO con herencia, polimorfismo, encapsulación y constructores](../../ejercicios/ud02.md#ex1-paquete-herencia-polimorfismo) (`CE2a`, `CE2b`, `CE2c`, `CE2d`, `CE2e`, `CE2f`, `CE2g`, `CE2h`)
- **Manual complementario:** [Arquitectura en capas en Python: POO, JSON, SQLite y Web segura](../../recursos/manuales/poo-ficheros-sqlite-web.md)
- **Vídeo recomendado:** [UD2 · Herencia, polimorfismo, encapsulación, módulos y paquetes](../../recursos/videos.md#ud02-video)
