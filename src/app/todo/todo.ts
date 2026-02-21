import { Component } from '@angular/core';
import { TodoService } from '../todo-service';
import { ToDo } from '../todo.model';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [CommonModule, FormsModule, TitleCasePipe],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  tasks: Array<ToDo> = [];
  taskTitle: string = "";
  taskDescription: string = "";

  constructor(private service: TodoService) {
    this.tasks = this.service.getTodos();
  }

  addNewtask() {
    let index = this.tasks.findIndex(task => task.title.toLowerCase() === this.taskTitle.toLowerCase());
    if (index === -1) {
      this.service.addTask(this.taskTitle, this.taskDescription)
      this.taskTitle = "";
      this.taskDescription = "";
    }
    else {
      alert(`${this.taskTitle} Task is alreasy exist`);
    }
  }
  toggleComplete(id: number) {
 this.service.toggleCompletion(id);
  }

  deleteTask(id: number){
    this.service.deleteTask(id);
  }
}
   
