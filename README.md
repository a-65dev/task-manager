# Task Manager

A feature-rich task manager built for practicing and experimenting with different development approaches. Focus is on improving frontend skills and exploring architecture patterns.

## 🚀 Demo

[View on GitHub Pages](https://a-65dev.github.io/task-manager)

## Features

- Create, complete, and delete tasks
- Dual view modes: List view and Kanban board view
- Archive Management: Work with archived tasks and control their visibility
- Filter and sort tasks by various criteria
- Local storage support for data persistence

## Task Details & Organization

- Rich task content: Add descriptions, subtasks, deadlines, and tags to each task
- Subtasks: Break down tasks into manageable steps with individual progress tracking
- Deadlines: Set due dates with visual indicators for upcoming and overdue tasks
- Tags & categorization: Organize tasks with custom tags and categories

## View Modes

- List View: Traditional task list with compact layout and detailed task cards
- Kanban Board: Visual board with columns for different task statuses (To Do, In Progress, Done)

## Task Management

- Active Tasks: Currently working tasks with full CRUD operations
- Archived Tasks: Mark tasks as archived manually or when deleting columns
- Restore Functionality: Move tasks back from archive to active list

## Advanced Filtering & Search

- Search functionality: Find tasks by title or description
- Sort options: By deadline, creation date, or alphabetical

## Tech Stack

Core Technologies:

- React / Vite
- TypeScript
- CSS

Routing:

- React Router - Client-side routing for navigation between views

Form Management & Validation:

- React Hook Form - Efficient form handling with minimal re-renders
- Zod - TypeScript-first schema validation and type inference

Drag & Drop:

- dnd-kit - Modern, performant drag-and-drop functionality for Kanban board

Deployment:

- gh-pages - GitHub Pages deployment

## Architecture Focus

This project serves as a playground for experimenting with:

- Component composition patterns
- State management approaches
- CSS architecture methodologies
- TypeScript best practices
- Responsive design techniques
- Client-side routing with React Router
- Form handling and validation with React Hook Form + Zod
- Drag and drop interactions with dnd-kit
- Local storage strategies
- Route-based code splitting and lazy loading
