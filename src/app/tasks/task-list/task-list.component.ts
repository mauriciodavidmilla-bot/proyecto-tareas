import { Component, inject, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application, isAndroid } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { Task } from '../../shared/task.model'
import { TaskService } from '../../shared/task.service'

@Component({
  standalone: false,
  selector: 'TaskList',
  templateUrl: './task-list.component.html',
  // NativeScript elige task-list.component.android.css o .ios.css al compilar
  styleUrls: ['./task-list.component.css'],
})
export class TaskListComponent implements OnInit {
  readonly taskService = inject(TaskService)
  private readonly routerExtensions = inject(RouterExtensions)

  newTitle = ''
  platformMessage = 'Toca una tarea para ver su detalle.'

  ngOnInit(): void {
    // Esta asignación ocurre solamente cuando la app corre en Android
    if (isAndroid) {
      this.platformMessage = 'Android: toca una tarea para ver su detalle.'
    }
  }

  onAddTap(): void {
    this.taskService.add(this.newTitle)
    this.newTitle = ''
  }

  onTaskTap(task: Task): void {
    this.routerExtensions.navigate(['/tasks', task.id], { transition: { name: 'slide' } })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
