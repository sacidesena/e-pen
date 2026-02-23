# E-Pen Drawing Application

A modern, web-based digital drawing application built using HTML5 Canvas and vanilla JavaScript. This project demonstrates Task-Directed Development methodology, where development follows a structured workflow: PRD → Task List → Code.

## 🎨 Features

- **Multiple Drawing Tools**: Brush, Pencil, and Marker with distinct visual characteristics
- **Color Selection**: Full color picker with preset color options
- **Brush Size Control**: Adjustable stroke width (1-50px)
- **Undo Functionality**: Remove last stroke with undo feature
- **Clear Canvas**: Start fresh with a single click
- **Export**: Download your artwork as PNG images
- **Responsive Design**: Works seamlessly on desktop and tablet devices
- **Touch Support**: Optimized for touch devices

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Usage

1. Open the application in your browser
2. Select a drawing tool (Brush, Pencil, or Marker)
3. Choose your color and brush size
4. Start drawing on the canvas
5. Use Undo to correct mistakes
6. Export your artwork when finished

## 📋 Task-Directed Development Methodology

This project follows a structured development approach that improves AI-assisted coding efficiency and project consistency.

### Why Task-Directed Development?

Traditional AI coding (Agent Mode) often involves:

- Random conversations without clear direction
- Context loss during long sessions
- Inconsistent code quality
- Difficulty tracking progress

**Task-Directed Development** solves these issues by:

- **Structured Thinking**: PRD defines all requirements upfront, preventing context loss
- **Incremental Progress**: Task list breaks large projects into small, verifiable steps
- **Consistency**: Each task references the PRD, maintaining project integrity
- **Error Reduction**: Controlled, measurable steps instead of random chatting

### Workflow: PRD → Task List → Code

```
┌─────────────┐
│   PRD.md    │  ← Comprehensive requirements document
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  TASKS.md   │  ← Detailed, sequential task breakdown
└──────┬──────┘
       │
       ▼
┌─────────────┐
│    Code     │  ← Implementation following tasks
└─────────────┘
```

### Key Components

- **PRD.md**: Product Requirements Document with all project specifications
- **TASKS.md**: Sequential list of implementable tasks with acceptance criteria
- **Cursor Rules**: `.cursor/rules/*.mdc` files that guide AI behavior

## 📁 Project Structure

```
epen-uygulama-prdli/
├── .cursor/
│   └── rules/
│       ├── create_prd.mdc      # Rule for creating PRDs
│       ├── generate_tasks.mdc   # Rule for generating task lists
│       └── process_tasks.mdc    # Rule for processing tasks
├── PRD_TEMPLATE.md              # Template for future PRDs
├── PRD.md                       # Product Requirements Document
├── TASKS.md                     # Task breakdown and tracking
├── WORKFLOW.md                  # Detailed workflow guide
├── README.md                    # This file
└── [app files]                  # Application source code
```

## 🛠️ Technology Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Canvas**: HTML5 Canvas API
- **Styling**: Modern CSS3
- **Build Tool**: Vite
- **Package Manager**: npm

## 📖 Documentation

- **PRD.md**: Complete product requirements
- **TASKS.md**: Development task list
- **WORKFLOW.md**: Step-by-step workflow guide
- **PRD_TEMPLATE.md**: Template for creating new PRDs

## 🎯 Getting Started with Task-Directed Development

### Step 1: Create PRD

Use the `@create_prd.mdc` rule in Cursor:

```
@create_prd.mdc I want to create a new project for [your project description]
```

This will guide you through creating a comprehensive PRD.md file.

### Step 2: Generate Tasks

Use the `@generate_tasks.mdc` rule:

```
@generate_tasks.mdc Generate tasks from PRD.md
```

This will analyze PRD.md and create a detailed TASKS.md file.

### Step 3: Process Tasks

Use the `@process_tasks.mdc` rule:

```
@process_tasks.mdc Start processing tasks from TASKS.md
```

This will implement tasks sequentially, following the PRD requirements.

For detailed instructions, see **WORKFLOW.md**.

## 🤝 Contributing

This project follows Task-Directed Development:

1. Update PRD.md if requirements change
2. Regenerate TASKS.md if PRD changes
3. Process tasks in order
4. Update task status as you work

## 📝 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Task-Directed Development methodology inspired by modern AI-assisted development practices
- Built with HTML5 Canvas for smooth drawing performance

**Status**: 🚧 In Development  
**Last Updated**: 2026-01-29
