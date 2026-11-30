# Uso de Inteligencia Artificial (IA)

## 1. Herramientas utilizadas

Durante el desarrollo del proyecto Muuvies se utilizaron herramientas de inteligencia artificial como apoyo para el análisis de errores, la revisión del código, la resolución de problemas y la elaboración de documentación.

Las herramientas utilizadas fueron:

- **Claude:** para analizar fragmentos de código, identificar posibles errores y proponer soluciones.
- **ChatGPT:** para recibir orientación sobre Ionic y Angular, realizar ajustes puntuales y revisar el funcionamiento de las funcionalidades implementadas.

Las respuestas generadas fueron revisadas, adaptadas e implementadas según las necesidades del proyecto. Posteriormente, se realizaron pruebas para comprobar el funcionamiento de los cambios.

## 2. Prompts utilizados

> Analiza el código proporcionado de las páginas Tab1, Tab2 y Tab3, junto con los servicios utilizados por la aplicación. Actualmente, las películas del catálogo y de Mi Lista no siempre se muestran correctamente: en algunas ocasiones aparecen de forma intermitente o solo se visualizan después de interactuar con la pantalla.
>
> En la consola también se presenta el error `NG0955`. Necesito que identifiques las posibles causas del problema, teniendo en cuenta el manejo de los datos recibidos desde la API, la actualización de la vista y el uso de identificadores en los bucles `@for`.
>
> Propón soluciones que respeten la estructura actual del proyecto y eviten modificaciones innecesarias en las funcionalidades que ya están funcionando.
>
> Revisa el código actual y proponé únicamente las modificaciones necesarias para solucionar los problemas detectados. Indicá en qué archivo debe realizarse cada cambio y especificá dónde debe colocarse cada fragmento de código.
>
> Estoy teniendo un problema con la visualización de las películas en el catálogo. La sección de Mi Lista muestra correctamente las películas guardadas, pero el catálogo general presenta un comportamiento irregular: en ocasiones no muestra los resultados y, después de interactuar con algún elemento de la pantalla, las películas aparecen.
>
> Necesito que analices el comportamiento a partir del código y de los mensajes de la consola del navegador. Indicame qué archivos o fragmentos adicionales necesitás revisar para encontrar la causa del problema y proponé una solución que no afecte las demás secciones de la aplicación.
>
> Indicame qué modificaciones debo realizar y cómo importar las variables correctamente, procurando mantener el funcionamiento actual de las consultas de películas y géneros.
>
> Necesito mejorar el manejo de estados de la página Catálogo. Actualmente, las películas se obtienen correctamente desde TMDB, pero quiero incorporar un indicador visual mientras se realiza la petición y un mensaje cuando ocurre un error de conexión o falla la carga de los datos.
>
> También quiero incluir un botón que permita volver a intentar la petición. Indicame los cambios necesarios en los archivos `tab1.page.ts`, `tab1.page.html` y `tab1.page.scss`, respetando el diseño actual de la aplicación y sin alterar la búsqueda ni la paginación.
>
> Ayudame a preparar la documentación del proyecto Muuvies para su entrega académica. Necesito elaborar un archivo README.md que describa el objetivo de la aplicación, sus funcionalidades, las tecnologías utilizadas, la fuente de datos, los integrantes y los pasos necesarios para instalar y ejecutar el proyecto.
>
> También necesito un archivo IA.md que documente el uso de herramientas de inteligencia artificial durante el desarrollo, incluyendo los principales prompts, las partes del proyecto en las que se recibió asistencia y las modificaciones realizadas.

## 3. Áreas del proyecto en las que se utilizó IA

La inteligencia artificial brindó asistencia durante el desarrollo y revisión de las siguientes áreas:

- **MuuviesService:** configuración y revisión de las consultas a la API de TMDB.
- **Catálogo (Tab1):** revisión de errores y funcionamiento de la búsqueda y carga de películas.
- **Géneros (Tab2):** revisión de la carga y visualización de los géneros.
- **Mi Lista (Tab3):** revisión del guardado y eliminación de películas.
- **Interfaz:** incorporación de indicadores de carga y mensajes de error.
- **Documentación:** elaboración y organización de los archivos README.md e IA.md.

## 4. Revisión y adaptación de las respuestas

Las sugerencias proporcionadas por las herramientas de inteligencia artificial fueron utilizadas como orientación y no se incorporaron directamente sin revisión.
Durante el desarrollo se realizaron ajustes en el código para adaptarlo a la estructura del proyecto y solucionar los problemas encontrados. Entre ellos:

- Corrección de problemas relacionados con la visualización de películas.
- Revisión del manejo de identificadores en los bucles de Angular.
- Ajustes en la actualización de la vista después de recibir datos de la API.
- Incorporación y revisión de indicadores de carga y mensajes de error.
- Adaptación de las consultas a TMDB mediante las variables de entorno.

Finalmente, se realizaron pruebas de funcionamiento para verificar que las modificaciones no afectaran las demás funcionalidades de la aplicación.
