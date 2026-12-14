import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { TasksRoutingModule } from './tasks-routing.module'
import { TaskListComponent } from './task-list/task-list.component'
import { TaskDetailComponent } from './task-detail/task-detail.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, TasksRoutingModule],
  declarations: [TaskListComponent, TaskDetailComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class TasksModule {}
