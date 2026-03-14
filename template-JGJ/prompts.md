# Chatbot: Usé Gemini para preparar el prompt y ChatGPT para ejecutar el prompt

# Prompts utilizados:

## Preparación del prompt inicial
Preparé un prompt en Word que le pasé a Gemini para mejorar:

Actua como experto en prompting y mejora el siguiente prompt:

"Actua como un programador senior experto
Estoy en un programa de desarrollo de software, tengo que hacer un ejercicio que tienes las siguientes instrucciones:
Crea un cronómetro y cuenta atrás. Toma como referencia de diseño el siguiente link: https://www.online-stopwatch.com
Genera el código necesario para usar dos archivos llamados “index.html” y “scripts.js”. Los archivos se encuentran ene l siguiente repositorio: https://github.com/Julio-Glez/I4Devs-stopwatch-202602-ro#
El código debe ser generado en JavaScript. "

## Primer prompt
Contexto y Rol:
Actúa como un Senior Frontend Developer & Mentor. Mi objetivo es resolver un desafío de desarrollo de software siguiendo las mejores prácticas de Clean Code y manipulación eficiente del DOM.
Tarea:
Desarrollar la lógica para un Cronómetro y una Cuenta Atrás (Timer) funcional.
Especificaciones Técnicas:
Archivos: Genera el contenido para index.html (estructura semántica) y scripts.js (lógica modular).
Referencia de UI/UX: Inspírate en la funcionalidad de online-stopwatch.com. El diseño debe ser limpio y responsive.
Requisitos de Código:
Usa JavaScript Moderno (ES6+).
Implementa funciones para: Iniciar, Pausar, Reiniciar (Reset).
Para la Cuenta Atrás, permite que el usuario ingrese el tiempo (minutos/segundos).
Asegura que el código esté debidamente comentado y sea fácil de integrar en el repositorio: https://github.com/Julio-Glez/AI4Devs-stopwatch-202602-ro.
Entregable:
Presenta primero el código del HTML y luego el archivo JavaScript, explicando brevemente la lógica detrás de la gestión de los intervalos (setInterval) para evitar fugas de memoria

## Segundo
Actualmente, la aplicación cuenta a partir de segundos, agrega que también cuente milisegundos y que se desplieguen en pantalla

## Tercero
Agrega las siguientes funciones:
Lap Times (vueltas)
animación tipo online-stopwatch
precisión tipo performance.now()
una UI mucho más moderna

Regresame el código completo listo para copiar de los archivos index y script

## Cuarto
Agrega sonido al terminar el timer y un botón para apagar el sonido, el botón debe aparecer solamente cuando esté sonando el sonido y desaparecer cuando no está sonando. Devuelve el código completo y listo para copiar de los archivos index y script



