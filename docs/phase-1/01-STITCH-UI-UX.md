# Encargo para Google Stitch — Fase 1

## Rol
Diseñador senior de producto digital y especialista UI/UX. Diseña una aplicación web privada de gestión y orquestación de proyectos entre herramientas de IA. No es un chatbot; es un centro de operaciones.

## Fuentes obligatorias
Lee en el repositorio:
- `docs/project/MASTER-PROJECT-BRIEF.md`
- `docs/project/ARCHITECTURE.md`
- `docs/project/ORCHESTRATION-ENGINE.md`

Si no puedes abrir el repositorio, adjunta esos tres archivos junto con este encargo.

## Objetivo
Proponer una experiencia desktop-first, responsive, limpia, moderna y corporativa. No inventar nombre comercial ni identidad definitiva; presentar propuestas justificadas.

## Pantallas
1. Dashboard: proyectos activos, tareas por estado, aprobaciones pendientes y actividad reciente.
2. Proyectos: listado, búsqueda, filtros, crear/editar.
3. Detalle de proyecto: resumen, documentos de contexto, workflow e historial.
4. Canvas de workflow: etapas, conexiones, dependencias y agentes.
5. Agentes: proveedor, capacidades, modalidad manual/API/SDK/MCP y estado real.
6. Centro de tareas: instrucciones, contexto enviado, criterios, resultados y acciones.
7. Preparación manual: paquete de prompt/contexto copiable; dejar claro que la ejecución ocurre fuera de la app.
8. Revisión: evaluar entregable contra criterios y aprobar/rechazar/solicitar cambios.
9. Contexto: documentos, versiones y decisiones.
10. Historial: cronología filtrable.
11. Configuración.

## Requisitos
- Diferenciar modo manual de integración automática.
- Nunca mostrar conectado si solo existe copia/pega.
- Mostrar bloqueos y su razón.
- Mostrar exactamente qué contexto se compartirá con cada agente.
- Confirmación para acciones externas o irreversibles.
- Estados vacíos, carga, error, éxito y permisos.
- Accesibilidad: contraste, foco visible, teclado y etiquetas.
- No depender solo del color para comunicar estados.
- No añadir funciones fuera del MVP ni diseñar autonomía total.

## Entregables
1. Mapa de navegación.
2. User flows principales.
3. Wireframes de baja fidelidad.
4. Propuesta visual de alta fidelidad.
5. Design system (colores, tipografía, espaciado, radios, sombras, iconografía).
6. Componentes reutilizables y estados.
7. Vistas responsive desktop/tablet/mobile.
8. Especificación de interacciones y accesibilidad.

## Formato de respuesta
Explica decisiones de diseño y entrega el prototipo editable/navegable en Stitch. Señala dudas y supuestos. No declares nada aprobado. No implementes backend ni inventes datos de producto.

## Criterios de aceptación
El prototipo permite entender cómo crear un proyecto, construir un workflow, asignar una tarea, preparar el paquete manual, registrar el resultado y aprobarlo. Las tareas bloqueadas y las modalidades de integración son inequívocas.
