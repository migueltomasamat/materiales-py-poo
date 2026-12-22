---
hide:
  - navigation
---

# UD5 · Ingeniería de proyecto completo en Python: análisis, depuración, pruebas y documentación

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA5](../../guia/resultados-aprendizaje/ra5.md)** (*Escribe programas en Python dando respuesta a problemas reales en diferentes campos de aplicación y teniendo en cuenta el contexto de uso.*, **20 %** del módulo) cubriendo `CE5a`–`CE5k`.

---

## 1. Del análisis riguroso a la implementación documentada

Resolver problemas reales con Python exige un proceso completo de ingeniería: **analizar y documentar requisitos**, evaluar **alternativas técnicas** valorando contexto de uso y coste, implementar la solución elegida de forma modular y documentada, y emplear el **depurador** para verificar el estado interno de los flujos críticos.

<iframe class="anatomy-embed" src="../../assets/ud05/ciclo-proyecto-python.html" loading="lazy"></iframe>

## 2. Pruebas unitarias, pruebas globales y control documentado de cambios

Toda entrega profesional incluye **pruebas diseñadas para cada módulo** (unitarias) y **pruebas del programa en su conjunto** (integración con `pytest` y `tmp_path`), documentando los resultados obtenidos, aplicando las correcciones oportunas cuando aparezcan discrepancias y registrando cada cambio en el historial de versiones (`CHANGELOG.md`).

<iframe class="anatomy-embed" src="../../assets/ud05/piramide-pruebas-cambios.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD5](../../ejercicios/ud05.md)
  - [Ejercicio 1 · Proyecto integral Python: ADR, código POO, depuración, pytest y changelog](../../ejercicios/ud05.md#ex1-proyecto-completo-analisis-pruebas) (`CE5a`, `CE5b`, `CE5c`, `CE5d`, `CE5e`, `CE5f`, `CE5g`, `CE5h`, `CE5i`, `CE5j`, `CE5k`)
- **Manual complementario:** [Arquitectura en capas en Python: POO, JSON, SQLite y Web segura](../../recursos/manuales/poo-ficheros-sqlite-web.md)
- **Vídeo recomendado:** [UD5 · Ingeniería de proyecto completo en Python: análisis, depuración, pruebas y documentación](../../recursos/videos.md#ud05-video)
