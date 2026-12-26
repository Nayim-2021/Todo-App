import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  tasks = signal([{ id: 0, title: 'TASK 1', Completed: false }]);
  title = signal('');
  editingId = signal<number | null>(null); // null = Add mode, id = Edit mode

  addTask() {
    if (!this.title().trim()) return;

    if (this.editingId() !== null) {
      // EDIT MODE - update old task
      this.tasks.update(tasks =>
        tasks.map(task =>
          task.id === this.editingId()
            ? { ...task, title: this.title() }
            : task
        )
      );
      this.editingId.set(null);
    } else {
      // ADD MODE - new task
      this.tasks.update(tasks => [
        ...tasks,
        { id: Date.now(), title: this.title(), Completed: false }
      ]);
    }
    this.title.set('');
  }

  editTask(task: any) {
    this.title.set(task.title);   // value populate in input
    this.editingId.set(task.id);  // remember which task
  }

  cancelEdit() {
    this.title.set('');
    this.editingId.set(null);
  }

  deleteTask(id: number) {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
  }

  updateTask(id: number) {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, Completed: !task.Completed } : task
      )
    );
  }
}
