"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodePanel = void 0;
const react_1 = __importStar(require("react"));
const CodePanel = ({ project }) => {
    const [selectedFile, setSelectedFile] = (0, react_1.useState)('');
    // Build file structure from generated code
    const buildFileStructure = () => {
        const structure = {};
        if (project.files) {
            Object.keys(project.files).forEach(filePath => {
                const parts = filePath.split('/');
                let current = structure;
                for (let i = 0; i < parts.length; i++) {
                    const part = parts[i];
                    if (i === parts.length - 1) {
                        // Last part is the file
                        current[part] = project.files[filePath];
                    }
                    else {
                        // It's a directory
                        if (!current[part]) {
                            current[part] = {};
                        }
                        current = current[part];
                    }
                }
            });
        }
        // Set default selected file
        if (!selectedFile && Object.keys(project.files || {}).length > 0) {
            const firstFile = Object.keys(project.files)[0];
            setSelectedFile(firstFile);
        }
        return structure;
    };
    const fileStructure = buildFileStructure();
    const renderFileTree = (node, path = '', depth = 0) => {
        return Object.keys(node).map((key) => {
            const currentPath = path ? `${path}/${key}` : key;
            const isFile = typeof node[key] === 'string';
            return (<div key={currentPath} style={{ marginLeft: depth * 16 }}>
          <div className={`file-item ${selectedFile === currentPath ? 'active' : ''} ${isFile ? 'file' : 'folder'}`} onClick={() => isFile && setSelectedFile(currentPath)}>
            {isFile ? '📄' : '📁'} {key}
          </div>
          {!isFile && renderFileTree(node[key], currentPath, depth + 1)}
        </div>);
        });
    };
    return (<div className="code-panel">
      <div className="code-layout">
        {/* File Explorer */}
        <div className="file-explorer">
          <div className="explorer-header">
            <h3>Project Files</h3>
          </div>
          <div className="file-tree">
            {renderFileTree(fileStructure)}
          </div>
        </div>

        {/* Code Editor */}
        <div className="code-editor">
          <div className="editor-header">
            <span>{selectedFile}</span>
            <button className="copy-btn" onClick={() => {
            if (project.files?.[selectedFile]) {
                navigator.clipboard.writeText(project.files[selectedFile]);
            }
        }}>
              Copy
            </button>
          </div>
          <div className="editor-content">
            <pre>{project.files?.[selectedFile] || 'Select a file to view code'}</pre>
          </div>
        </div>

        {/* File Info */}
        <div className="file-info">
          <h4>File Information</h4>
          <div className="info-section">
            <strong>Path:</strong> {selectedFile}
          </div>
          <div className="info-section">
            <strong>Type:</strong> {selectedFile.split('.').pop()?.toUpperCase()}
          </div>
          <div className="info-section">
            <strong>Size:</strong> {(project.files?.[selectedFile]?.length || 0)} characters
          </div>
        </div>
      </div>
    </div>);
};
exports.CodePanel = CodePanel;
