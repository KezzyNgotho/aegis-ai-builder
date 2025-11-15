import React, { useState } from 'react';

interface CodePanelProps {
  project: any;
}

export const CodePanel: React.FC<CodePanelProps> = ({ project }) => {
  const [selectedFile, setSelectedFile] = useState<string>('');

  // Build file structure from generated code
  const buildFileStructure = () => {
    const structure: any = {};
    
    if (project.files) {
      Object.keys(project.files).forEach(filePath => {
        const parts = filePath.split('/');
        let current = structure;
        
        for (let i = 0; i < parts.length; i++) {
          const part = parts[i];
          if (i === parts.length - 1) {
            // Last part is the file
            current[part] = project.files[filePath];
          } else {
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

  const renderFileTree = (node: any, path: string = '', depth: number = 0) => {
    return Object.keys(node).map((key) => {
      const currentPath = path ? `${path}/${key}` : key;
      const isFile = typeof node[key] === 'string';
      
      return (
        <div key={currentPath} style={{ marginLeft: depth * 16 }}>
          <div 
            className={`file-item ${selectedFile === currentPath ? 'active' : ''} ${isFile ? 'file' : 'folder'}`}
            onClick={() => isFile && setSelectedFile(currentPath)}
          >
            {isFile ? '📄' : '📁'} {key}
          </div>
          {!isFile && renderFileTree(node[key], currentPath, depth + 1)}
        </div>
      );
    });
  };

  return (
    <div className="code-panel">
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
            <button 
              className="copy-btn"
              onClick={() => {
                if (project.files?.[selectedFile]) {
                  navigator.clipboard.writeText(project.files[selectedFile]);
                }
              }}
            >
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
    </div>
  );
};