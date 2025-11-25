import { useState } from 'react';
import './App.css';
import JsonFormatter from './components/JsonFormatter';
import RegexTester from './components/RegexTester';
import ColorPalette from './components/ColorPalette';
import Base64Tool from './components/Base64Tool';
import UrlEncoder from './components/UrlEncoder';
import HashGenerator from './components/HashGenerator';
import MockDataGenerator from './components/MockDataGenerator';
import DiffChecker from './components/DiffChecker';
import MarkdownPreviewer from './components/MarkdownPreviewer';
import StringUtilities from './components/StringUtilities';
import GitignoreGenerator from './components/GitignoreGenerator';

type Tool = 'json' | 'regex' | 'color' | 'base64' | 'url' | 'hash' | 'mock' | 'diff' | 'markdown' | 'string' | 'git' | null;

interface NavItem {
  id: Tool;
  name: string;
  icon: string;
  description: string;
}

function App() {
  const [activeTool, setActiveTool] = useState<Tool>(null);

  const tools: NavItem[] = [
    { id: 'json', name: 'JSON Formatter', icon: '{ }', description: 'Format and validate JSON' },
    { id: 'regex', name: 'Regex Tester', icon: '.*', description: 'Test regular expressions' },
    { id: 'color', name: 'Color Palette', icon: '🎨', description: 'Generate color schemes' },
    { id: 'base64', name: 'Base64', icon: '⚡', description: 'Encode/decode Base64' },
    { id: 'url', name: 'URL Encoder', icon: '🔗', description: 'Encode/decode URLs' },
    { id: 'hash', name: 'Hash Generator', icon: '#', description: 'Generate hashes' },
    { id: 'mock', name: 'Mock Data', icon: '🎲', description: 'Generate mock data' },
    { id: 'diff', name: 'Diff Checker', icon: '⚖️', description: 'Compare text blocks' },
    { id: 'markdown', name: 'Markdown Preview', icon: '📑', description: 'Preview markdown' },
    { id: 'string', name: 'String Utilities', icon: '🔤', description: 'Transform strings' },
    { id: 'git', name: '.gitignore Generator', icon: '📄', description: 'Generate .gitignore files' },
  ];

  const renderTool = () => {
    switch (activeTool) {
      case 'json':
        return <JsonFormatter />;
      case 'regex':
        return <RegexTester />;
      case 'color':
        return <ColorPalette />;
      case 'base64':
        return <Base64Tool />;
      case 'url':
        return <UrlEncoder />;
      case 'hash':
        return <HashGenerator />;
      case 'mock':
        return <MockDataGenerator />;
      case 'diff':
        return <DiffChecker />;
      case 'markdown':
        return <MarkdownPreviewer />;
      case 'string':
        return <StringUtilities />;
      case 'git':
        return <GitignoreGenerator />;
      default:
        return (
          <div className="welcome-container fade-in">
            <h2 className="gradient-text">Welcome to Dev Helper Tools</h2>
            <p>Select a tool from the sidebar to get started</p>
            <div className="tools-grid">
              {tools.map((tool) => (
                <div
                  key={tool.id}
                  className="tool-card hover-lift"
                  onClick={() => setActiveTool(tool.id)}
                >
                  <div style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--spacing-sm)' }}>
                    {tool.icon}
                  </div>
                  <h3>{tool.name}</h3>
                  <p>{tool.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Dev Helper</h1>
          <p>Essential Developer Tools</p>
        </div>
        <nav className="nav-menu">
          {tools.map((tool) => (
            <button
              key={tool.id}
              className={`nav-item ${activeTool === tool.id ? 'active' : ''}`}
              onClick={() => setActiveTool(tool.id)}
            >
              <span className="nav-item-icon">{tool.icon}</span>
              <span>{tool.name}</span>
            </button>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        {renderTool()}
      </main>
    </div>
  );
}

export default App;
