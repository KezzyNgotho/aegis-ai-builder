import React, { useState } from 'react';
import './CodePreview.css';

interface CodePreviewProps {
  generatedCode: any;
}

export const CodePreview: React.FC<CodePreviewProps> = ({ generatedCode }) => {
  const [selectedFile, setSelectedFile] = useState<{category: string, path: string, content: string} | null>(null);

  const allFiles: {category: string, path: string, content: string}[] = [];

  // Flatten all files into a single array
  Object.keys(generatedCode).forEach(category => {
    Object.entries(generatedCode[category]).forEach(([path, content]) => {
      allFiles.push({
        category,
        path,
        content: content as string
      });
    });
  });

  const handleFileSelect = (file: typeof allFiles[0]) => {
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

  return (
    <div className="code-preview">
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
          {Object.keys(generatedCode).map(category => (
            <div key={category} className="category">
              <div className="category-name">📁 {category}/</div>
              {Object.keys(generatedCode[category]).map(path => (
                <div
                  key={path}
                  className={`file-item ${selectedFile?.path === path && selectedFile?.category === category ? 'selected' : ''}`}
                  onClick={() => handleFileSelect({ category, path, content: generatedCode[category][path] })}
                >
                  📄 {path}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Code Editor */}
        <div className="code-editor">
          {selectedFile ? (
            <>
              <div className="editor-header">
                <span>{selectedFile.category}/{selectedFile.path}</span>
              </div>
              <pre className="code-content">
                <code>{selectedFile.content}</code>
              </pre>
            </>
          ) : (
            <div className="no-file-selected">
              <p>Select a file to view its content</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};