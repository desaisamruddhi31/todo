import { Injectable } from '@angular/core';
import { ToDo } from './todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  todos: Array<ToDo> = [
    { id: 1, title: "meditation", status: false },
    { id: 2, title: "yoga", description: "for good health", status: false },
    { id: 3, title: "study", description: "ExAMs next week", status: false }
  ]


  getTodos() {
    return this.todos;
  }

  addTask(taskName: string, desc: string) {
    let todo = {
      id: this.todos.length + 1,
      title: taskName,
      description: desc,
      status: false,
    }
    this.todos.push(todo);
  }

  toggleCompletion(id: number) {
    let index = this.todos.findIndex(index => index.id === id);
    this.todos[index].status = !this.todos[index].status;
  }

  deleteTask(id: number) {
    let index = this.todos.findIndex(index => index.id === id);
    this.todos.splice(index, 1);
  }
}
