# Quick Start Guide

## 📍 Where to Run Commands

**All commands should be run from the root directory:**
```
aegis-ai-builder/
```

## 🚀 Step-by-Step Setup

### 1. Install Dependencies

From the **root directory** (`aegis-ai-builder/`):

```bash
# Install main project dependencies
npm install

# Install web interface dependencies
cd src/web-interface
npm install
cd ../..
```

### 2. Build the Project (Optional but Recommended)

```bash
npm run build
```

### 3. Start the Services

You need **TWO terminal windows**:

#### Terminal 1: API Server
From the **root directory** (`aegis-ai-builder/`):

```bash
npm run web:server
```

This will start the API server on **http://localhost:3001**

You should see:
```
🚀 Aegis AI Builder API server running on port 3001
📡 API endpoint: http://localhost:3001/api
```

#### Terminal 2: Web Interface
From the **root directory** (`aegis-ai-builder/`):

```bash
npm run web:dev
```

This will start the Vite dev server on **http://localhost:5173**

You should see:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 4. Open the Web Interface

Open your browser and go to:
```
http://localhost:5173
```

## 📋 Command Reference

### From Root Directory (`aegis-ai-builder/`):

| Command | Description | Port |
|---------|-------------|------|
| `npm run web:server` | Start API server | 3001 |
| `npm run web:dev` | Start web interface | 5173 |
| `npm run build` | Build TypeScript | - |
| `npm run dev` | CLI mode (alternative) | - |

### Alternative: Run from Web Interface Directory

If you prefer, you can also run from `src/web-interface/`:

```bash
# Terminal 1: API Server (from root)
npm run web:server

# Terminal 2: Web Interface (from src/web-interface/)
cd src/web-interface
npm run dev
```

## 🔧 Troubleshooting

### Port Already in Use

If port 3001 is taken:
```bash
# Set custom port
PORT=3002 npm run web:server
```

If port 5173 is taken, Vite will automatically use the next available port.

### Dependencies Not Found

Make sure you've installed dependencies in both places:
```bash
# Root directory
npm install

# Web interface directory
cd src/web-interface
npm install
```

### TypeScript Errors

Build the project first:
```bash
npm run build
```

### API Connection Error

Make sure:
1. The API server is running (Terminal 1)
2. The web interface is pointing to the correct URL
3. Check `src/web-interface/src/components/ChatPanel.tsx` line 72:
   ```typescript
   const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
   ```

## 🎯 Quick Test

1. Start both servers (Terminal 1 & 2)
2. Open http://localhost:5173
3. Try this prompt:
   ```
   Create a voting dApp where users stake TRAC tokens to vote on content
   ```
4. Click "Generate →"
5. Watch the progress messages
6. Check the Preview tab when done!

## 📁 Directory Structure

```
aegis-ai-builder/              ← Run commands from HERE
├── src/
│   └── web-interface/        ← Web UI code
│       ├── server.ts         ← API server
│       └── src/
│           └── components/   ← React components
└── package.json              ← Root package.json
```

## ✅ Success Indicators

**API Server (Terminal 1):**
- ✅ "🚀 Aegis AI Builder API server running on port 3001"
- ✅ No error messages

**Web Interface (Terminal 2):**
- ✅ "Local: http://localhost:5173/"
- ✅ Browser opens successfully
- ✅ Chat interface is visible

**When Generating:**
- ✅ Progress messages appear
- ✅ Files are created in `generated-dapps/`
- ✅ Preview tab shows generated code

---

**Need help?** Check the main README.md for more details!

