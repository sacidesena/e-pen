/**
 * E-Pen Drawing Application
 * Main JavaScript file
 * 
 * This file will be implemented following the Task-Directed Development methodology
 * Tasks will be processed sequentially from TASKS.md
 */

// Canvas setup - will be initialized after DOM loads
let canvas;
let ctx;

// Application state
const appState = {
    currentTool: 'brush',
    currentColor: '#000000',
    brushSize: 5,
    isDrawing: false,
    lastX: 0,
    lastY: 0,
    history: [],
    maxHistory: 50
};

/**
 * Initialize the application
 * This function will be implemented in TASK-004
 */
function init() {
    console.log('E-Pen Drawing Application initialized');
    
    // Get canvas element
    canvas = document.getElementById('drawingCanvas');
    if (!canvas) {
        console.error('Canvas element not found!');
        return;
    }
    
    ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error('Could not get 2D context!');
        return;
    }
    
    // Set canvas size
    resizeCanvas();
    
    // Initialize tool settings
    applyToolSettings();
    
    // Event listeners will be added in subsequent tasks
    setupEventListeners();
    
    // Initialize undo button state
    updateUndoButton();
}

/**
 * Resize canvas to fit container
 * This function will be implemented in TASK-017
 */
function resizeCanvas() {
    const container = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;
    
    // Calculate display size
    const displayWidth = container.clientWidth - 40;
    const displayHeight = container.clientHeight - 40;
    
    // Save current canvas content if exists
    const currentImageData = appState.history.length > 0 
        ? appState.history[appState.history.length - 1] 
        : null;
    
    // Set display size
    canvas.style.width = displayWidth + 'px';
    canvas.style.height = displayHeight + 'px';
    
    // Set actual size considering device pixel ratio
    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
    
    // Reset transform and scale context to match device pixel ratio
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    
    // Clear canvas
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, displayWidth, displayHeight);
    
    // Restore previous content if exists
    if (currentImageData) {
        // Note: This is a simplified restore - full implementation would need proper scaling
        try {
            ctx.putImageData(currentImageData, 0, 0);
        } catch (e) {
            // If restore fails, just clear canvas
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, displayWidth, displayHeight);
        }
    }
    
    // Restore drawing settings
    applyToolSettings();
}

/**
 * Setup event listeners
 * This function will be implemented in TASK-004 and TASK-005
 */
function setupEventListeners() {
    // Tool selection
    const toolButtons = document.querySelectorAll('.tool-btn');
    toolButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tool = e.currentTarget.dataset.tool;
            selectTool(tool);
        });
    });
    
    // Color picker
    const colorPicker = document.getElementById('colorPicker');
    colorPicker.addEventListener('change', (e) => {
        appState.currentColor = e.target.value;
        selectColor(e.target.value);
    });
    
    // Preset colors
    const presetColors = document.querySelectorAll('.preset-color');
    presetColors.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const color = e.currentTarget.dataset.color;
            selectColor(color);
        });
    });
    
    // Brush size slider
    const brushSlider = document.getElementById('brushSize');
    brushSlider.addEventListener('input', (e) => {
        appState.brushSize = parseInt(e.target.value);
        updateBrushSizeDisplay();
    });
    
    // Action buttons
    document.getElementById('undoBtn').addEventListener('click', undo);
    document.getElementById('clearBtn').addEventListener('click', clearCanvas);
    document.getElementById('exportBtn').addEventListener('click', exportCanvas);
    
    // Mouse events for drawing
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Touch events for drawing
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd);
    
    // Window resize
    window.addEventListener('resize', resizeCanvas);
    
    // Initialize brush size display
    updateBrushSizeDisplay();
}

/**
 * Apply tool-specific drawing settings
 */
function applyToolSettings() {
    ctx.strokeStyle = appState.currentColor;
    ctx.lineWidth = appState.brushSize;
    
    switch (appState.currentTool) {
        case 'brush':
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.globalAlpha = 1.0;
            break;
        case 'pencil':
            ctx.lineCap = 'square';
            ctx.lineJoin = 'miter';
            ctx.globalAlpha = 1.0;
            break;
        case 'marker':
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.globalAlpha = 0.5;
            break;
    }
}

/**
 * Select drawing tool
 * This function will be implemented in TASK-009
 */
function selectTool(tool) {
    appState.currentTool = tool;
    
    // Update UI
    document.querySelectorAll('.tool-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tool="${tool}"]`).classList.add('active');
    
    // Apply tool-specific settings
    applyToolSettings();
}

/**
 * Select color
 * This function will be implemented in TASK-010 and TASK-011
 */
function selectColor(color) {
    appState.currentColor = color;
    
    // Update color picker
    document.getElementById('colorPicker').value = color;
    
    // Update preset colors UI
    document.querySelectorAll('.preset-color').forEach(btn => {
        btn.classList.remove('active');
    });
    const presetBtn = document.querySelector(`[data-color="${color}"]`);
    if (presetBtn) {
        presetBtn.classList.add('active');
    }
    
    // Apply color to canvas
    applyToolSettings();
}

/**
 * Update brush size display
 * This function will be implemented in TASK-012
 */
function updateBrushSizeDisplay() {
    document.getElementById('brushSizeValue').textContent = `${appState.brushSize}px`;
}

/**
 * Get mouse/touch coordinates relative to canvas
 */
function getCoordinates(e) {
    if (!canvas) return { x: 0, y: 0 };
    
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    // Canvas display size (what user sees)
    const displayWidth = rect.width;
    const displayHeight = rect.height;
    
    // Canvas actual size (internal resolution)
    const actualWidth = canvas.width / dpr;
    const actualHeight = canvas.height / dpr;
    
    // Calculate scale factors
    const scaleX = actualWidth / displayWidth;
    const scaleY = actualHeight / displayHeight;
    
    let clientX, clientY;
    
    if (e.touches) {
        // Touch event
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else {
        // Mouse event
        clientX = e.clientX;
        clientY = e.clientY;
    }
    
    return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
    };
}

/**
 * Start drawing
 */
function startDrawing(e) {
    e.preventDefault();
    appState.isDrawing = true;
    const coords = getCoordinates(e);
    appState.lastX = coords.x;
    appState.lastY = coords.y;
    
    // Save canvas state for undo
    saveCanvasState();
    
    // Start path
    applyToolSettings();
    ctx.beginPath();
    ctx.moveTo(appState.lastX, appState.lastY);
}

/**
 * Draw on canvas
 */
function draw(e) {
    if (!appState.isDrawing) return;
    e.preventDefault();
    
    const coords = getCoordinates(e);
    const currentX = coords.x;
    const currentY = coords.y;
    
    // Apply tool settings
    applyToolSettings();
    
    // Draw line
    ctx.beginPath();
    ctx.moveTo(appState.lastX, appState.lastY);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();
    
    // Update last position
    appState.lastX = currentX;
    appState.lastY = currentY;
}

/**
 * Stop drawing
 */
function stopDrawing(e) {
    if (appState.isDrawing) {
        appState.isDrawing = false;
    }
}

/**
 * Handle touch start
 */
function handleTouchStart(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousedown', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    startDrawing(mouseEvent);
}

/**
 * Handle touch move
 */
function handleTouchMove(e) {
    e.preventDefault();
    if (e.touches.length > 0 && appState.isDrawing) {
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent('mousemove', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        draw(mouseEvent);
    }
}

/**
 * Handle touch end
 */
function handleTouchEnd(e) {
    e.preventDefault();
    stopDrawing();
}

/**
 * Save canvas state for undo
 */
function saveCanvasState() {
    const dpr = window.devicePixelRatio || 1;
    const displayWidth = canvas.width / dpr;
    const displayHeight = canvas.height / dpr;
    
    if (appState.history.length >= appState.maxHistory) {
        appState.history.shift(); // Remove oldest
    }
    appState.history.push(ctx.getImageData(0, 0, displayWidth, displayHeight));
}

/**
 * Update undo button state
 */
function updateUndoButton() {
    const undoBtn = document.getElementById('undoBtn');
    if (undoBtn) {
        undoBtn.disabled = appState.history.length === 0;
    }
}

/**
 * Undo last stroke
 * This function will be implemented in TASK-014 and TASK-015
 */
function undo() {
    if (appState.history.length === 0) {
        // Clear canvas if no history
        const dpr = window.devicePixelRatio || 1;
        const displayWidth = canvas.width / dpr;
        const displayHeight = canvas.height / dpr;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, displayWidth, displayHeight);
        return;
    }
    
    // Remove last state
    appState.history.pop();
    
    // Clear canvas
    const dpr = window.devicePixelRatio || 1;
    const displayWidth = canvas.width / dpr;
    const displayHeight = canvas.height / dpr;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, displayWidth, displayHeight);
    
    // Restore to previous state
    if (appState.history.length > 0) {
        ctx.putImageData(appState.history[appState.history.length - 1], 0, 0);
    }
    
    // Update undo button state
    updateUndoButton();
}

/**
 * Clear canvas
 * This function will be implemented in TASK-016
 */
function clearCanvas() {
    if (confirm('Are you sure you want to clear the canvas?')) {
        const dpr = window.devicePixelRatio || 1;
        const displayWidth = canvas.width / dpr;
        const displayHeight = canvas.height / dpr;
        
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, displayWidth, displayHeight);
        appState.history = [];
        updateUndoButton();
    }
}

/**
 * Export canvas as PNG
 * This function will be implemented in TASK-018
 */
function exportCanvas() {
    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    link.download = `epen-drawing-${timestamp}.png`;
    link.href = dataURL;
    link.click();
}

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
