import { Injectable } from "@nestjs/common";

// La anotacion @Injectable sirve para que podamos "inyectar" codigo en otra parte de la app.
// Como por ejemplo reutilizar funciones que consulten una BD.
@Injectable()
export class TasksService {

    getTasks() {
        return ['Task 1', 'Task 2', 'Task 3']
    }
}