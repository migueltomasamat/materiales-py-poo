---
hide:
  - navigation
---

# Guía didáctica

## Presentación

El módulo profesional **Programación orientada a objetos (`5100`)** consolida la arquitectura de aplicaciones reales en Python (75 horas · 9 ECTS): fundamentos de clases, objetos, atributos, tipos de métodos y ortogonalidad; herencia, polimorfismo, encapsulación, constructores/destructores y paquetes; gestión de ficheros de texto, JSON y serialización; conexión y gestión de bases de datos (`sqlite3`/PostgreSQL) integradas con aplicaciones web seguras; y desarrollo completo documentado, depurado y probado para problemas reales.

## Características del módulo profesional

| Característica | Detalle |
| :--- | :--- |
| **Código oficial** | `5100` — Programación orientada a objetos |
| **Curso de especialización** | Curso de Especialización en Desarrollo de Aplicaciones en Lenguaje Python (Grado Superior · Nivel Máster de FP) |
| **Normativa de referencia** | RD 566/2024 (`BOE-A-2024-12503`) |
| **Duración básica estatal** | 75 horas (9 créditos ECTS) |
| **Atribución docente** | Cuerpo de Profesores de Enseñanza Secundaria · Especialidad Informática |

## Metodología y entregas

Desarrollo incremental de proyectos orientados a objetos en **Python 3.13** aplicando separación por capas (dominio POO, persistencia en ficheros/BD, interfaz web segura y suite de pruebas `pytest`), control de versiones y revisión de requisitos OWASP.

!!! info "Gestión de entregas, plazos y avisos de grupo"
    Las entregas evaluables, plazos concretos, pruebas y avisos específicos de cada grupo se gestionan a través de **Aules**.

## Contenidos del módulo profesional

| Unidad | Título | RA asociado | Peso del RA | Boletín |
| :---: | :--- | :---: | :---: | :---: |
| **UD1** | [Fundamentos de la Programación Orientada a Objetos en Python](../temario/ud01/index.md) | [RA1](resultados-aprendizaje/ra1.md) | 20 % | [Boletín UD1](../ejercicios/ud01.md) |
| **UD2** | [Herencia, polimorfismo, encapsulación, módulos y paquetes](../temario/ud02/index.md) | [RA2](resultados-aprendizaje/ra2.md) | 20 % | [Boletín UD2](../ejercicios/ud02.md) |
| **UD3** | [Gestión de ficheros, objeto File, JSON y serialización de objetos](../temario/ud03/index.md) | [RA3](resultados-aprendizaje/ra3.md) | 20 % | [Boletín UD3](../ejercicios/ud03.md) |
| **UD4** | [Bases de datos, aplicaciones web en Python y seguridad web](../temario/ud04/index.md) | [RA4](resultados-aprendizaje/ra4.md) | 20 % | [Boletín UD4](../ejercicios/ud04.md) |
| **UD5** | [Ingeniería de proyecto completo en Python: análisis, depuración, pruebas y documentación](../temario/ud05/index.md) | [RA5](resultados-aprendizaje/ra5.md) | 20 % | [Boletín UD5](../ejercicios/ud05.md) |

## Contenidos mínimos

| Unidad / RA | Contenidos mínimos exigibles |
| :---: | :--- |
| **UD1 · [RA1](resultados-aprendizaje/ra1.md)** *(20 %)* | Concepto de objeto, atributos, métodos, clases e instancias, constructores (`__init__`), destructores (`__del__` y context managers), ortogonalidad de métodos y tipos de métodos (instancia, `@classmethod`, `@staticmethod`, `@property`). |
| **UD2 · [RA2](resultados-aprendizaje/ra2.md)** *(20 %)* | Herencia y reutilización de clases (`super()`), objetos/atributos y uso de `self`, polimorfismo (duck typing y `abc.ABC`), encapsulación (`_protegido`, `__privado`, `@property`), constructores/destructores en jerarquías y empaquetado en módulos y paquetes. |
| **UD3 · [RA3](resultados-aprendizaje/ra3.md)** *(20 %)* | Apertura segura de ficheros (`open` + `with` + `pathlib`), métodos del objeto File (`read`, `readline`, `readlines`, `write`, `writelines`, `seek`, `tell`), propiedades (`name`, `mode`, `encoding`, `closed`), lectura/escritura JSON y conversión de objetos a cadenas (`__str__`, `__repr__`, `json.dumps`). |
| **UD4 · [RA4](resultados-aprendizaje/ra4.md)** *(20 %)* | Conexión y creación de bases de datos (`sqlite3`), consultas parametrizadas, inserción y borrado en bloque (`executemany`), creación de interfaz web Python (`Flask`/`FastAPI`), integración formulario web ↔ BD y requisitos/verificación de seguridad web (SQLi, XSS, CSRF, validación y cabeceras). |
| **UD5 · [RA5](resultados-aprendizaje/ra5.md)** *(20 %)* | Análisis riguroso documentado del problema, alternativas y selección por contexto/coste, implementación documentada, depuración, diseño y ejecución de pruebas unitarias e integración, validación de resultados esperados y registro documentado de cambios. |

## Bibliografía recomendada

| Portada | Título | Autor/es | Editorial | Año | ISBN |
| :---: | :--- | :--- | :--- | :---: | :--- |
| [![Portada Curso intensivo de Python (3.ª ed.)](../assets/bibliografia/matthes-2024.svg){ .book-cover-thumb }](../recursos/bibliografia/matthes-2024.md) | [**Curso intensivo de Python (3.ª ed.)**](../recursos/bibliografia/matthes-2024.md) | Eric Matthes | Anaya Multimedia | 2024 | `978-84-415-4924-1` |
| [![Portada Python a fondo](../assets/bibliografia/ramirez-2021.svg){ .book-cover-thumb }](../recursos/bibliografia/ramirez-2021.md) | [**Python a fondo**](../recursos/bibliografia/ramirez-2021.md) | Óscar Ramírez Jiménez | Marcombo | 2021 | `978-84-267-3227-9` |
| [![Portada Python para análisis de datos (3.ª ed.)](../assets/bibliografia/mckinney-2023.svg){ .book-cover-thumb }](../recursos/bibliografia/mckinney-2023.md) | [**Python para análisis de datos (3.ª ed.)**](../recursos/bibliografia/mckinney-2023.md) | Wes McKinney | Anaya Multimedia | 2023 | `978-84-415-4683-7` |

## Evaluación

### Resultados de aprendizaje

| RA | Resultado de aprendizaje | Unidad | Peso en el módulo |
| :---: | :--- | :---: | :---: |
| [**RA1**](resultados-aprendizaje/ra1.md) | [Caracteriza la programación orientada a objetos organizándolos y relacionándolos con el código para manejarlos.](resultados-aprendizaje/ra1.md) | [UD1](../temario/ud01/index.md) | **20 %** |
| [**RA2**](resultados-aprendizaje/ra2.md) | [Aplica la programación orientada a objetos para generar código eficiente y correctamente estructurado.](resultados-aprendizaje/ra2.md) | [UD2](../temario/ud02/index.md) | **20 %** |
| [**RA3**](resultados-aprendizaje/ra3.md) | [Gestiona y maneja la creación de ficheros usando código Python.](resultados-aprendizaje/ra3.md) | [UD3](../temario/ud03/index.md) | **20 %** |
| [**RA4**](resultados-aprendizaje/ra4.md) | [Conecta y gestiona bases de datos partiendo de entradas de datos desde aplicaciones Web.](resultados-aprendizaje/ra4.md) | [UD4](../temario/ud04/index.md) | **20 %** |
| [**RA5**](resultados-aprendizaje/ra5.md) | [Escribe programas en Python dando respuesta a problemas reales en diferentes campos de aplicación y teniendo en cuenta el contexto de uso.](resultados-aprendizaje/ra5.md) | [UD5](../temario/ud05/index.md) | **20 %** |
| **Total** | **5 resultados de aprendizaje** | **5 UDs** | **100 %** |

### Criterios de evaluación

Utiliza el filtro por **RA** o el buscador para consultar los **41 criterios de evaluación** oficiales (`RD 566/2024`).

<div class="ce-filter-widget" data-ce-filter-widget>
  <div class="ce-filter-controls">
    <div class="ce-filter-pills" role="group" aria-label="Filtrar criterios por Resultado de Aprendizaje">
      <button type="button" class="ce-pill is-active" data-ra="ALL" aria-pressed="true">Todos (41)</button>
      <button type="button" class="ce-pill" data-ra="RA1" aria-pressed="false">RA1 (20 %)</button>
      <button type="button" class="ce-pill" data-ra="RA2" aria-pressed="false">RA2 (20 %)</button>
      <button type="button" class="ce-pill" data-ra="RA3" aria-pressed="false">RA3 (20 %)</button>
      <button type="button" class="ce-pill" data-ra="RA4" aria-pressed="false">RA4 (20 %)</button>
      <button type="button" class="ce-pill" data-ra="RA5" aria-pressed="false">RA5 (20 %)</button>
    </div>
    <div class="ce-filter-row">
      <input type="search" class="ce-search-input" placeholder="Buscar por código (ej. CE1a) o palabra clave..." aria-label="Buscar criterio de evaluación" />
      <div class="ce-summary" aria-live="polite">
        <span class="ce-badge">Criterios: <strong data-ce-count>41</strong></span>
        <span class="ce-badge">Peso en RA: <strong data-ce-ra-sum>—</strong></span>
        <span class="ce-badge">Peso global: <strong data-ce-global-sum>100,00 %</strong></span>
      </div>
    </div>
  </div>
  <div class="ce-ra-banner" hidden></div>
  <div class="ce-table-wrap">
    <table class="ce-table">
      <thead>
        <tr>
          <th>RA</th>
          <th>Código</th>
          <th>Criterio de evaluación</th>
          <th class="num">Peso en RA</th>
          <th class="num">Peso global</th>
        </tr>
      </thead>
      <tbody>
        <tr data-ra="RA1" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1a</td><td>Se ha definido el concepto de objeto.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1b</td><td>Se ha definido la forma de agrupar datos (atributos).</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1c</td><td>Se ha descrito las operaciones a ejecutar sobre los datos (métodos).</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1d</td><td>Se han descrito las clases y las instancias de los objetos.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1e</td><td>Se ha caracterizado el concepto de constructor.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1f</td><td>Se ha caracterizado el concepto de destructor.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1g</td><td>Se ha definido el concepto de ortogonalidad de los métodos.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1h</td><td>Se ha caracterizado los tipos de métodos.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2a</td><td>Se ha escrito una clase que se pueda reutilizar con herencias.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2b</td><td>Se ha escrito una clase nueva en base de una clase ya creada.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2c</td><td>Se ha escrito un programa usando objetos y atributos.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2d</td><td>Se han escrito instrucciones self en métodos.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2e</td><td>Se ha escrito un programa usando las propiedades de polimorfismo y encapsulación.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2f</td><td>Se han escrito programas que incluyan constructores.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2g</td><td>Se han escrito programas que incluyan destructores.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2h</td><td>Se han escrito módulos y paquetes y se han usado en un programa de forma correcta.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3a</td><td>Se han escrito líneas de código que permiten la apertura de ficheros.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3b</td><td>Se han utilizado distintos métodos del objeto File.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3c</td><td>Se conocen propiedades del objeto File y se han usado correctamente en el código.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3d</td><td>Se ha escrito código para tratar ficheros JSON.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3e</td><td>Se ha escrito código permite cambiar objetos a cadenas.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4a</td><td>Se ha conectado con éxito una base de datos usando código Python.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="11.00" data-peso-global="2.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4b</td><td>Se ha creado una nueva base de datos usando código Python.</td><td class="num">11 %</td><td class="num">2,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="11.00" data-peso-global="2.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4c</td><td>Se han realizado consultas contra la base de datos conectada.</td><td class="num">11 %</td><td class="num">2,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="11.00" data-peso-global="2.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4d</td><td>Se han incluido nuevos registros en la base de datos.</td><td class="num">11 %</td><td class="num">2,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="11.00" data-peso-global="2.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4e</td><td>Se han eliminado registros en bloque de la base de datos.</td><td class="num">11 %</td><td class="num">2,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="11.00" data-peso-global="2.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4f</td><td>Se ha creado un interfaz web usando Python.</td><td class="num">11 %</td><td class="num">2,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="11.00" data-peso-global="2.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4g</td><td>Se ha conectado la base de datos a una web y se permite escribir nuevos registros usando entrada de texto desde la web.</td><td class="num">11 %</td><td class="num">2,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="11.00" data-peso-global="2.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4h</td><td>Se conocen los requisitos de seguridad web en Python.</td><td class="num">11 %</td><td class="num">2,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="11.00" data-peso-global="2.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4i</td><td>Se han verificado los requisitos de seguridad mínimos establecidos.</td><td class="num">11 %</td><td class="num">2,20 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="2.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5a</td><td>Se ha analizado el problema a resolver documentándolo de forma rigurosa.</td><td class="num">10 %</td><td class="num">2,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5b</td><td>Se han indicado posibles soluciones al problema.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5c</td><td>Se ha seleccionado la solución considerada más adecuada de acuerdo al contexto y al posible costo de la implementación.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5d</td><td>Se ha escrito la solución en Python, documentándola debidamente.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5e</td><td>Se ha utilizado el depurador.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5f</td><td>Se han diseñado pruebas para cada una de las partes del programa.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5g</td><td>Se han ejecutado las pruebas y documentado los resultados.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5h</td><td>Se ha verificado que los resultados son los esperados.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5i</td><td>Se han realizado cambios en caso de ser necesarios, documentándolos.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5j</td><td>Se ha probado el programa en su conjunto.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="9.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5k</td><td>Se han documentado cambios en caso de producirse.</td><td class="num">9 %</td><td class="num">1,80 %</td></tr>
        <tr class="ce-empty-row" hidden>
          <td colspan="5">No hay criterios de evaluación que coincidan con el filtro seleccionado.</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">Total visible</td>
          <td class="num" data-ce-foot-ra>—</td>
          <td class="num" data-ce-foot-global>100,00 %</td>
        </tr>
      </tfoot>
    </table>
  </div>
</div>

### Instrumentos de evaluación

| Instrumento | Descripción | Ficha |
| :--- | :--- | :---: |
| [**Pruebas objetivas**](instrumentos/pruebas-objetivas.md) | Pruebas prácticas individuales y supuestos técnicos evaluando los criterios oficiales del módulo | [Ver detalle](instrumentos/pruebas-objetivas.md) |
| [**Actividades entregables**](instrumentos/actividades-entregables.md) | Boletines prácticos, laboratorios reproducibles, informes técnicos y repositorios entregados en Aules/GitHub | [Ver detalle](instrumentos/actividades-entregables.md) |
| [**Observación directa**](instrumentos/observacion-directa.md) | Seguimiento continuo en el aula de la metodología de trabajo, seguridad, depuración y rigor técnico | [Ver detalle](instrumentos/observacion-directa.md) |
| [**Exposiciones y defensa**](instrumentos/exposiciones.md) | Defensa técnica oral y demostración en vivo de los resultados, arquitecturas y evidencias generadas | [Ver detalle](instrumentos/exposiciones.md) |

## Contacto del profesor

| Campo | Información |
| :--- | :--- |
| **Docente** | Miguel Ángel Tomás Amat |
| **Centro** | IES Poeta Paco Mollà (Petrer) |
| **Correo electrónico** | `migueltomas.informatica@iespacomolla.es` |
| **GitHub** | [github.com/migueltomasamat](https://github.com/migueltomasamat) |
| **Tutorías y avisos de grupo** | Consultar horarios y convocatorias actualizadas en **Aules** |
