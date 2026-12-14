# Lista de tareas con NativeScript y Angular

Proyecto basado en `@nativescript/template-drawer-navigation-ng` (menú lateral y ruteo por módulos).
El enlace de la consigna ya no está disponible; el template está en
https://github.com/NativeScript/nativescript-app-templates, carpeta `packages/template-drawer-navigation-ng`.

Agrega un módulo de tareas: ver la lista, crear tareas, abrir el detalle y marcarlas como hechas.

## Dónde está cada requisito

| # | Requisito | Ubicación |
|---|---|---|
| 1 | Basado en el template, ruteo por features | `src/app/app-routing.module.ts` |
| 2 | Dos componentes nuevos | `src/app/tasks/task-list`, `src/app/tasks/task-detail` |
| 3 | Módulo nuevo | `src/app/tasks/tasks.module.ts` |
| 4 | Submódulo de ruteo | `src/app/tasks/tasks-routing.module.ts` |
| 5 | Integración al menú lateral | `src/app/app.component.html` |
| 6 | Service global inyectado | `src/app/shared/task.service.ts` (usado en el menú y en las dos pantallas) |
| 7 | `ngFor` | `src/app/tasks/task-list/task-list.component.html` |
| 8 | Estilos por plataforma | `task-list.component.android.css` y `task-list.component.ios.css` |
| 9 | Ícono propio | `App_Resources/.../ic_tasks.png` |
| 10 | Asignación solo en Android | `ngOnInit` de `task-list.component.ts` |

## Cómo ejecutarlo

```shell
npm install
ns run android   # o: ns run ios
```
