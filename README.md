# 🗡️ Inventario Nine Sols (Vanilla JS + Node.js)

## 🎯 Objetivo del Proyecto

Documentar el crecimiento y desarrollo de una aplicación full-stack construida desde cero, aplicando buenas prácticas de control de versiones con ramas (`git-flow`) y Pull Requests.

El propósito principal de este proyecto es afianzar las bases de la ingeniería de software web:

- Integrar correctamente el **Frontend** con el **Backend**.
- Manejar peticiones HTTP nativas para construir un **CRUD completo** (`GET`, `POST`, `PUT`, `DELETE`).
- Dominar el flujo de datos asíncronos (`fetch`, streams).
- Configurar manualmente políticas de CORS y seguridad en un entorno puro de **JavaScript** y **Node.js**, sin depender de frameworks o librerías de terceros.

---

## 📷 Vista previa

![Vista previa de la interfaz](./assets/render-users-02.png)
![Formulario para crear un nuevo usuario](./assets/form-create.png)

---

## 🎮 Contexto de la Aplicación

Una plataforma de registro e inventario orientada a la comunidad de jugadores de **Nine Sols**, permitiendo gestionar perfiles o registros de usuario de forma persistente y controlada desde el servidor.

---

## 🛠️ Stack Tecnológico

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla), Fetch API.
- **Backend:** Node.js (Módulo nativo `http`).
- **Control de Versiones:** Git & GitHub (Metodología de ramas / _Git-flow_).

---

## 📋 Fases de Desarrollo (Roadmap)

El proyecto se construye paso a paso mediante ramas de características (_feature branches_):

1. [x] Estructura inicial y configuración del repositorio.
2. [x] Configuración del servidor nativo en Node.js.
3. [x] Creación del archivo `JSON` y manejo de lectura con el módulo `fs`.
4. [x] Implementación de lectura(`GET`).
5. [x] Html para mostrar los datos desde el backend.
6. [x] `fetch` funcional desde el frontend para comunicarse con el backend.
7. [x] Renderizado e inicialización de datos correcto.
8. [x] Módulo para crear un nuevo usuario.
9. [x] Estilos pensados en una buena experiencia de usuario.
10. [x] En el backend programar la ruta `POST`.
11. [x] Agregar nuevas `CORS`.
12. [x] Implementar lectura del cuerpo de la petición.
13. [x] Modificar el _JSON_ con el módulo `node:fs/promises` y `writeFile()` de node.
14. [x] Validar los datos que vienen desde el cliente.
15. [x] Probar su correcto funcionamiento con _Thunder Client_.
16. [x] Validaciones del lado del cliente funcional.
17. [x] Convertir datos de los inputs a los tipos de datos necesarios.
18. [x] Función encargada de hacer la petición (`POST`).
19. [x] Volver a pintar la tabla mostrando el nuevo usuario, esto por medio de una callback.
20. [ ] En una versión más adelante, agregar _*span*_ y manejar errores visualmente.
21. [x] Validar el metodo (`DELETE`), extraer el `id` y eliminar el usuario.
22. [x] Crear una función en _fileServices.js_ que busque por el `id` y filtre un nuevo arreglo y sobreescriba los datos `JSON`.
23. [x] Probar quue el devuelva el código correcto y que si elimine el usuario con _Thunder Client_.
24. [x] Función encargada de hacer la petición (`DELETE`).
25. [x] Asignar atributo `data-userId` con el valor del id del usuario al elemento `tr` dinámico.
26. [x] asignar atributo `data-action*` a los botones de eliminar y editar.
27. [x] Delegación de eventos en el contenedor padre para capturar cuando se de clic a eliminar.
28. [x] Integración del frontend con el backend para eliminar correctamente un usuario.
29. [ ] TODO: Cuando finalice refactorizar quien se encarga de capturar los errores en el FRONT MIRAR GPT.
30. [ ] Implementación de actualización(`PUT`).
31. [ ] Validaciones tanto en cliente como en servidor.

---

## Version 0.4.0
