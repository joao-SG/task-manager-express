import { TaskRepository } from '../repositories/task.repository';
import { ITaskDocument } from '../models/task.model';
import { CreateTaskDTO, UpdateTaskDTO, TaskListQuery, TaskStatus, TaskPriority } from '../types/task.types';

export class TaskService {
  private taskRepository: TaskRepository;

  constructor() {
    this.taskRepository = new TaskRepository();
  }

  async createTask(taskData: CreateTaskDTO): Promise<ITaskDocument> {
    // Validate required fields
    if (!taskData.title || taskData.title.trim().length === 0) {
      throw new Error('Title is required');
    }

    if (!taskData.description || taskData.description.trim().length === 0) {
      throw new Error('Description is required');
    }

    // Validate status if provided
    if (taskData.status && !Object.values(TaskStatus).includes(taskData.status)) {
      throw new Error(`Invalid status. Must be one of: ${Object.values(TaskStatus).join(', ')}`);
    }

    // Validate priority if provided
    if (taskData.priority && !Object.values(TaskPriority).includes(taskData.priority)) {
      throw new Error(`Invalid priority. Must be one of: ${Object.values(TaskPriority).join(', ')}`);
    }

    // Validate due date if provided
    if (taskData.dueDate) {
      const dueDate = new Date(taskData.dueDate);
      if (isNaN(dueDate.getTime())) {
        throw new Error('Invalid due date format');
      }
      // Check if due date is in the past
      if (dueDate < new Date()) {
        throw new Error('Due date cannot be in the past');
      }
    }

    return await this.taskRepository.create(taskData);
  }

  async getTaskById(id: string): Promise<ITaskDocument> {
    if (!id) {
      throw new Error('Task ID is required');
    }

    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new Error('Task not found');
    }

    return task;
  }

  async listTasks(query: TaskListQuery = {}): Promise<{ tasks: ITaskDocument[]; total: number; hasMore: boolean }> {
    // Validate limit
    const limit = query.limit || 10;
    if (limit < 1 || limit > 100) {
      throw new Error('Limit must be between 1 and 100');
    }

    // Validate offset
    const offset = query.offset || 0;
    if (offset < 0) {
      throw new Error('Offset must be non-negative');
    }

    // Validate status if provided
    if (query.status && !Object.values(TaskStatus).includes(query.status)) {
      throw new Error(`Invalid status. Must be one of: ${Object.values(TaskStatus).join(', ')}`);
    }

    // Validate priority if provided
    if (query.priority && !Object.values(TaskPriority).includes(query.priority)) {
      throw new Error(`Invalid priority. Must be one of: ${Object.values(TaskPriority).join(', ')}`);
    }

    const { tasks, total } = await this.taskRepository.findAll(query);
    const hasMore = offset + tasks.length < total;

    return { tasks, total, hasMore };
  }

  async updateTask(id: string, updateData: UpdateTaskDTO): Promise<ITaskDocument> {
    if (!id) {
      throw new Error('Task ID is required');
    }

    // Check if task exists
    const exists = await this.taskRepository.exists(id);
    if (!exists) {
      throw new Error('Task not found');
    }

    // Validate status if provided
    if (updateData.status && !Object.values(TaskStatus).includes(updateData.status)) {
      throw new Error(`Invalid status. Must be one of: ${Object.values(TaskStatus).join(', ')}`);
    }

    // Validate priority if provided
    if (updateData.priority && !Object.values(TaskPriority).includes(updateData.priority)) {
      throw new Error(`Invalid priority. Must be one of: ${Object.values(TaskPriority).join(', ')}`);
    }

    // Validate due date if provided
    if (updateData.dueDate) {
      const dueDate = new Date(updateData.dueDate);
      if (isNaN(dueDate.getTime())) {
        throw new Error('Invalid due date format');
      }
    }

    // Validate title if provided
    if (updateData.title !== undefined && updateData.title.trim().length === 0) {
      throw new Error('Title cannot be empty');
    }

    // Validate description if provided
    if (updateData.description !== undefined && updateData.description.trim().length === 0) {
      throw new Error('Description cannot be empty');
    }

    const task = await this.taskRepository.update(id, updateData);
    if (!task) {
      throw new Error('Failed to update task');
    }

    return task;
  }

  async deleteTask(id: string): Promise<void> {
    if (!id) {
      throw new Error('Task ID is required');
    }

    const task = await this.taskRepository.delete(id);
    if (!task) {
      throw new Error('Task not found');
    }
  }
}

