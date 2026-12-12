import Task from '../models/Task.js';

// Create a new task
export const addTask = data => Task.create(data);

// Retrieve all tasks or filter by completion status
export const listTasks = completed => {
    const filter = {};

    if (completed !== undefined) {
        filter.isCompleted = completed === 'true';
    }

    return Task.find(filter).sort({ createdAt: -1 });
};

// Retrieve a specific task
export const findTask = id => Task.findById(id);

// Update an existing task
export const updateTask = (id, data) => {
    return Task.findByIdAndUpdate(
        id,
        { $set: data },
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete a task
export const deleteTask = id => Task.findByIdAndDelete(id);