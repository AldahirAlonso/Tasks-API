import { Controller, Get } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller({})
export class TaskController {

    // Llamar funcion getTasks de clase tasksService.ts por medio de un constructor.
    constructor(private tasksService:TasksService) {}

    @Get('/tasks')
    // Esta funcion retorna el arreglo de tasks.service.ts.
    getAllTasks() {
        return this.tasksService.getTasks();
    }
}