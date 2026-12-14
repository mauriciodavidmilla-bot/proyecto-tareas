import { computed, Injectable, signal } from '@angular/core'
import { Task } from './task.model'

// providedIn: 'root' crea una sola instancia para toda la aplicación,
// así el menú lateral y las pantallas de Tareas comparten los mismos datos.
@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly _tasks = signal<Task[]>([
    { id: 1, title: 'Repasar módulos', description: 'Releer cómo se declaran los NgModule.', done: true },
    { id: 2, title: 'Practicar ruteo', description: 'Probar carga diferida con loadChildren.', done: false },
    { id: 3, title: 'Entregar proyecto', description: 'Subir el repositorio y copiar la URL.', done: false },
  ])

  readonly tasks = this._tasks.asReadonly()
  readonly pendingCount = computed(() => this._tasks().filter((task) => !task.done).length)

  getById(id: number): Task | undefined {
    return this._tasks().find((task) => task.id === id)
  }

  add(title: string): void {
    const cleanTitle = title.trim()
    if (!cleanTitle) {
      return
    }
    const nextId = Math.max(0, ...this._tasks().map((task) => task.id)) + 1
    this._tasks.update((tasks) => [
      ...tasks,
      { id: nextId, title: cleanTitle, description: 'Tarea creada desde la app.', done: false },
    ])
  }

  toggle(id: number): void {
    this._tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    )
  }
}
