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
exports.CodePreview = void 0;
const react_1 = __importStar(require("react"));
require("./CodePreview.css");
const CodePreview = ({ generatedCode }) => {
    const [selectedFile, setSelectedFile] = (0, react_1.useState)(null);
    const allFiles = [];
    // Flatten all files into a single array
    Object.keys(generatedCode).forEach(category => {
        Object.entries(generatedCode[category]).forEach(([path, content]) => {
            allFiles.push({
                category,
                path,
                content: content
            });
        });
    });
    const handleFileSelect = (file) => {
        setSelectedFile(file);
    };
    const downloadProject = () => {
        // Create a zip file with all generated code
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(generatedCode, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "generated-dapp.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    };
    return (<div className="code-preview">
      <div className="code-header">
        <h2>💻 Generated Code</h2>
        <button onClick={downloadProject} className="download-btn">
          📥 Download Project
        </button>
      </div>

      <div className="code-layout">
        {/* File Explorer */}
        <div className="file-explorer">
          <h3>Project Structure</h3>
          {Object.keys(generatedCode).map(category => (<div key={category} className="category">
              <div className="category-name">📁 {category}/</div>
              {Object.keys(generatedCode[category]).map(path => (<div key={path} className={`file-item ${selectedFile?.path === path && selectedFile?.category === category ? 'selected' : ''}`} onClick={() => handleFileSelect({ category, path, content: generatedCode[category][path] })}>
                  📄 {path}
                </div>))}
            </div>))}
        </div>

        {/* Code Editor */}
        <div className="code-editor">
          {selectedFile ? (<>
              <div className="editor-header">
                <span>{selectedFile.category}/{selectedFile.path}</span>
              </div>
              <pre className="code-content">
                <code>{selectedFile.content}</code>
              </pre>
            </>) : (<div className="no-file-selected">
              <p>Select a file to view its content</p>
            </div>)}
        </div>
      </div>
    </div>);
};
exports.CodePreview = CodePreview;
