import { Component, inject, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

import { Task } from '../../shared/task.model'
import { TaskService } from '../../shared/task.service'

@Component({
  standalone: false,
  selector: 'TaskDetail',
  templateUrl: './task-detail.component.html',
})
export class TaskDetailComponent implements OnInit {
  private readonly taskService = inject(TaskService)
  private readonly route = inject(ActivatedRoute)
  private readonly routerExtensions = inject(RouterExtensions)

  private taskId = 0

  ngOnInit(): void {
    this.taskId = Number(this.route.snapshot.paramMap.get('id'))
  }

  // Se lee siempre del servicio para reflejar los cambios de estado
  get task(): Task | undefined {
    return this.taskService.getById(this.taskId)
  }

  onToggleTap(): void {
    this.taskService.toggle(this.taskId)
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
