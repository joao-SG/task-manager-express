import { Request, Response } from 'express';
import { TaskService } from '../services/task.service';
import { ResponseUtil } from '../utils/response.util';
import { CreateTaskDTO, UpdateTaskDTO, TaskListQuery } from '../types/task.types';

export class TaskController {
  private taskService: TaskService;

  constructor() {
    this.taskService = new TaskService();
  }

  createTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const taskData: CreateTaskDTO = req.body;
      const task = await this.taskService.createTask(taskData);

      res.status(201).json(ResponseUtil.success(task, 'Task created successfully'));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create task';
      res.status(400).json(ResponseUtil.error(message));
    }
  };

  getTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const task = await this.taskService.getTaskById(id);

      res.status(200).json(ResponseUtil.success(task));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to get task';
      const statusCode = message === 'Task not found' ? 404 : 500;
      res.status(statusCode).json(ResponseUtil.error(message));
    }
  };

  listTasks = async (req: Request, res: Response): Promise<void> => {
    try {
      const query: TaskListQuery = {
        limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
        offset: req.query.offset ? parseInt(req.query.offset as string) : undefined,
        status: req.query.status as any,
        priority: req.query.priority as any
      };

      const result = await this.taskService.listTasks(query);

      res.status(200).json(
        ResponseUtil.successWithPagination(
          result.tasks,
          {
            limit: query.limit || 10,
            offset: query.offset || 0,
            total: result.total,
            hasMore: result.hasMore
          },
          'Tasks retrieved successfully'
        )
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to list tasks';
      res.status(400).json(ResponseUtil.error(message));
    }
  };

  updateTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const updateData: UpdateTaskDTO = req.body;
      const task = await this.taskService.updateTask(id, updateData);

      res.status(200).json(ResponseUtil.success(task, 'Task updated successfully'));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update task';
      const statusCode = message === 'Task not found' ? 404 : 400;
      res.status(statusCode).json(ResponseUtil.error(message));
    }
  };

  deleteTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      await this.taskService.deleteTask(id);

      res.status(200).json(ResponseUtil.success(null, 'Task deleted successfully'));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete task';
      const statusCode = message === 'Task not found' ? 404 : 400;
      res.status(statusCode).json(ResponseUtil.error(message));
    }
  };
}

