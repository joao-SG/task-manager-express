import { TaskModel, ITaskDocument } from '../models/task.model';
import { CreateTaskDTO, UpdateTaskDTO, TaskListQuery } from '../types/task.types';

export class TaskRepository {
  async create(taskData: CreateTaskDTO): Promise<ITaskDocument> {
    const task = new TaskModel(taskData);
    return await task.save();
  }

  async findById(id: string): Promise<ITaskDocument | null> {
    return await TaskModel.findById(id);
  }

  async findAll(query: TaskListQuery = {}): Promise<{ tasks: ITaskDocument[]; total: number }> {
    const {
      limit = 10,
      offset = 0,
      status,
      priority
    } = query;

    // Build filter object
    const filter: any = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    // Execute query with pagination
    const [tasks, total] = await Promise.all([
      TaskModel.find(filter)
        .sort({ createdAt: -1 }) // Sort by newest first
        .skip(offset)
        .limit(limit)
        .exec(),
      TaskModel.countDocuments(filter)
    ]);

    return { tasks, total };
  }

  async update(id: string, updateData: UpdateTaskDTO): Promise<ITaskDocument | null> {
    return await TaskModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );
  }

  async delete(id: string): Promise<ITaskDocument | null> {
    return await TaskModel.findByIdAndDelete(id);
  }

  async exists(id: string): Promise<boolean> {
    const count = await TaskModel.countDocuments({ _id: id });
    return count > 0;
  }
}

