import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Task } from '../models/task.interface';
import { CreateTaskDto } from '../models/create-task.dto';
import { UpdateTaskDto } from '../models/update-task.dto';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  findAll(): Task[] {
    return this.tasks;
  }

  findByTitle(title: string): Task {
    const task = this.tasks.find(
      (t) => t.title.toLowerCase() === title.toLowerCase(),
    );
    if (!task) {
      throw new HttpException(
        {
          status: 'NOT FOUND',
          message: `Task with title "${title}" not found`,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    return task;
  }

  create(createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: this.nextId++,
      title: createTaskDto.title,
      startedAt: new Date(createTaskDto.startedAt),
      isCompleted: createTaskDto.isCompleted,
    };
    this.tasks.push(newTask);
    return newTask;
  }

  update(id: number, updateTaskDto: UpdateTaskDto): void {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new HttpException(
        {
          status: 'NOT FOUND',
          message: `Task with id ${id} not found`,
        },
        HttpStatus.NOT_FOUND,
      );
    }

    const existing = this.tasks[index];
    if (updateTaskDto.title !== undefined) {
      existing.title = updateTaskDto.title;
    }
    if (updateTaskDto.startedAt !== undefined) {
      existing.startedAt = new Date(updateTaskDto.startedAt);
    }
    if (updateTaskDto.isCompleted !== undefined) {
      existing.isCompleted = updateTaskDto.isCompleted;
    }
  }

  delete(id: number): { message: string } {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new HttpException(
        {
          status: 'NOT FOUND',
          message: `Task with id ${id} not found`,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    this.tasks.splice(index, 1);
    return { message: `Task with id ${id} deleted successfully` };
  }
}
