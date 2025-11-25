import { useState } from 'react';
import CopyButton from './CopyButton';

interface Language {
    name: string;
    category: string;
}

interface CommitTemplate {
    type: string;
    emoji: string;
    description: string;
    example: string;
}

export default function GitHelper() {
    const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
    const [gitignoreContent, setGitignoreContent] = useState('');
    const [commitType, setCommitType] = useState('');
    const [commitScope, setCommitScope] = useState('');
    const [commitDescription, setCommitDescription] = useState('');
    const [generatedCommit, setGeneratedCommit] = useState('');
    const [activeTab, setActiveTab] = useState<'gitignore' | 'commit'>('gitignore');

    const languages: Language[] = [
        { name: 'Node', category: 'Backend' },
        { name: 'Python', category: 'Backend' },
        { name: 'Java', category: 'Backend' },
        { name: 'Go', category: 'Backend' },
        { name: 'Rust', category: 'Backend' },
        { name: 'PHP', category: 'Backend' },
        { name: 'Ruby', category: 'Backend' },
        { name: 'React', category: 'Frontend' },
        { name: 'Vue', category: 'Frontend' },
        { name: 'Angular', category: 'Frontend' },
        { name: 'macOS', category: 'OS' },
        { name: 'Windows', category: 'OS' },
        { name: 'Linux', category: 'OS' },
        { name: 'VisualStudioCode', category: 'IDE' },
        { name: 'JetBrains', category: 'IDE' },
        { name: 'Vim', category: 'IDE' },
    ];

    const commitTemplates: CommitTemplate[] = [
        { type: 'feat', emoji: '✨', description: 'A new feature', example: 'feat(auth): add OAuth2 login' },
        { type: 'fix', emoji: '🐛', description: 'A bug fix', example: 'fix(api): resolve null pointer exception' },
        { type: 'docs', emoji: '📝', description: 'Documentation changes', example: 'docs(readme): update installation steps' },
        { type: 'style', emoji: '💄', description: 'Code style changes', example: 'style(css): format with prettier' },
        { type: 'refactor', emoji: '♻️', description: 'Code refactoring', example: 'refactor(utils): simplify validation logic' },
        { type: 'perf', emoji: '⚡', description: 'Performance improvements', example: 'perf(db): optimize query performance' },
        { type: 'test', emoji: '✅', description: 'Adding tests', example: 'test(auth): add unit tests for login' },
        { type: 'chore', emoji: '🔧', description: 'Maintenance tasks', example: 'chore(deps): update dependencies' },
        { type: 'ci', emoji: '👷', description: 'CI/CD changes', example: 'ci(github): add automated tests' },
        { type: 'build', emoji: '📦', description: 'Build system changes', example: 'build(webpack): update config' },
    ];

    const gitignoreTemplates: { [key: string]: string } = {
        Node: `# Node
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.npm
.env
.env.local
dist/
build/`,
        Python: `# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
env/
venv/
*.egg-info/
.pytest_cache/`,
        Java: `# Java
*.class
*.jar
*.war
*.ear
target/
.gradle/
build/
.idea/
*.iml`,
        Go: `# Go
*.exe
*.exe~
*.dll
*.so
*.dylib
*.test
*.out
vendor/`,
        Rust: `# Rust
target/
Cargo.lock
**/*.rs.bk
*.pdb`,
        PHP: `# PHP
vendor/
composer.lock
.env
*.log
storage/
bootstrap/cache/`,
        Ruby: `# Ruby
*.gem
*.rbc
/.config
/coverage/
/InstalledFiles
/pkg/
/spec/reports/
/vendor/bundle`,
        React: `# React
node_modules/
build/
.env.local
.env.development.local
.env.test.local
.env.production.local
npm-debug.log*`,
        Vue: `# Vue
node_modules/
dist/
.env.local
.env.*.local
npm-debug.log*`,
        Angular: `# Angular
node_modules/
dist/
.angular/
.env`,
        macOS: `# macOS
.DS_Store
.AppleDouble
.LSOverride
._*`,
        Windows: `# Windows
Thumbs.db
ehthumbs.db
Desktop.ini
$RECYCLE.BIN/`,
        Linux: `# Linux
*~
.fuse_hidden*
.directory
.Trash-*`,
        VisualStudioCode: `# VSCode
.vscode/
*.code-workspace`,
        JetBrains: `# JetBrains
.idea/
*.iml
*.iws`,
        Vim: `# Vim
[._]*.s[a-v][a-z]
[._]*.sw[a-p]
[._]s[a-rt-v][a-z]
[._]ss[a-gi-z]
[._]sw[a-p]`,
    };

    const toggleLanguage = (lang: string) => {
        setSelectedLanguages(prev =>
            prev.includes(lang)
                ? prev.filter(l => l !== lang)
                : [...prev, lang]
        );
    };

    const generateGitignore = () => {
        const content = selectedLanguages
            .map(lang => gitignoreTemplates[lang] || '')
            .filter(Boolean)
            .join('\n\n');

        setGitignoreContent(content || '# Select languages/frameworks to generate .gitignore');
    };

    const generateCommitMessage = () => {
        const template = commitTemplates.find(t => t.type === commitType);
        if (!template) return;

        const scope = commitScope ? `(${commitScope})` : '';
        const emoji = template.emoji;
        const message = `${emoji} ${commitType}${scope}: ${commitDescription}`;

        setGeneratedCommit(message);
    };

    const categories = [...new Set(languages.map(l => l.category))];

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">Git Helper Tools</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Generate .gitignore files and commit messages
                </p>
            </div>

            <div className="tool-content">
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)', borderBottom: '2px solid var(--border-color)' }}>
                    <button
                        onClick={() => setActiveTab('gitignore')}
                        style={{
                            background: 'transparent',
                            color: activeTab === 'gitignore' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                            padding: 'var(--spacing-md) var(--spacing-lg)',
                            borderRadius: '0',
                            fontWeight: '600',
                            borderBottom: activeTab === 'gitignore' ? '2px solid var(--accent-primary)' : 'none',
                            marginBottom: '-2px',
                        }}
                    >
                        📄 .gitignore Generator
                    </button>
                    <button
                        onClick={() => setActiveTab('commit')}
                        style={{
                            background: 'transparent',
                            color: activeTab === 'commit' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                            padding: 'var(--spacing-md) var(--spacing-lg)',
                            borderRadius: '0',
                            fontWeight: '600',
                            borderBottom: activeTab === 'commit' ? '2px solid var(--accent-primary)' : 'none',
                            marginBottom: '-2px',
                        }}
                    >
                        💬 Commit Message Generator
                    </button>
                </div>

                {activeTab === 'gitignore' && (
                    <div>
                        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-md)' }}>
                                Select Languages & Frameworks
                            </label>

                            {categories.map(category => (
                                <div key={category} style={{ marginBottom: 'var(--spacing-lg)' }}>
                                    <h3 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-muted)', marginBottom: 'var(--spacing-sm)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        {category}
                                    </h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-sm)' }}>
                                        {languages.filter(l => l.category === category).map(lang => (
                                            <button
                                                key={lang.name}
                                                onClick={() => toggleLanguage(lang.name)}
                                                style={{
                                                    background: selectedLanguages.includes(lang.name) ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                                                    color: selectedLanguages.includes(lang.name) ? 'white' : 'var(--text-secondary)',
                                                    padding: 'var(--spacing-sm) var(--spacing-md)',
                                                    borderRadius: 'var(--radius-md)',
                                                    fontSize: 'var(--font-size-sm)',
                                                    border: selectedLanguages.includes(lang.name) ? 'none' : '1px solid var(--border-color)',
                                                }}
                                                className="hover-lift"
                                            >
                                                {lang.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={generateGitignore}
                            disabled={selectedLanguages.length === 0}
                            style={{
                                background: selectedLanguages.length === 0 ? 'var(--bg-tertiary)' : 'var(--accent-gradient)',
                                color: 'white',
                                padding: 'var(--spacing-md) var(--spacing-xl)',
                                borderRadius: 'var(--radius-md)',
                                fontWeight: '600',
                                width: '100%',
                                marginBottom: 'var(--spacing-lg)',
                                opacity: selectedLanguages.length === 0 ? 0.5 : 1,
                            }}
                            className="hover-lift"
                        >
                            Generate .gitignore
                        </button>

                        {gitignoreContent && (
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>
                                        Generated .gitignore
                                    </label>
                                    <CopyButton text={gitignoreContent} />
                                </div>
                                <pre style={{
                                    background: 'var(--bg-secondary)',
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--border-color)',
                                    maxHeight: '400px',
                                    overflow: 'auto',
                                    fontSize: 'var(--font-size-sm)',
                                    lineHeight: '1.6',
                                }}>
                                    {gitignoreContent}
                                </pre>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'commit' && (
                    <div>
                        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                                Commit Type
                            </label>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--spacing-sm)' }}>
                                {commitTemplates.map(template => (
                                    <button
                                        key={template.type}
                                        onClick={() => setCommitType(template.type)}
                                        style={{
                                            background: commitType === template.type ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                                            color: commitType === template.type ? 'white' : 'var(--text-secondary)',
                                            padding: 'var(--spacing-md)',
                                            borderRadius: 'var(--radius-md)',
                                            fontSize: 'var(--font-size-sm)',
                                            border: commitType === template.type ? 'none' : '1px solid var(--border-color)',
                                            textAlign: 'left',
                                        }}
                                        className="hover-lift"
                                        title={template.example}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', marginBottom: 'var(--spacing-xs)' }}>
                                            <span style={{ fontSize: 'var(--font-size-lg)' }}>{template.emoji}</span>
                                            <strong>{template.type}</strong>
                                        </div>
                                        <div style={{ fontSize: 'var(--font-size-xs)', opacity: 0.8 }}>
                                            {template.description}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                            <div>
                                <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                                    Scope (optional)
                                </label>
                                <input
                                    type="text"
                                    value={commitScope}
                                    onChange={(e) => setCommitScope(e.target.value)}
                                    placeholder="e.g., auth, api, ui"
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <div>
                                <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                                    Description
                                </label>
                                <input
                                    type="text"
                                    value={commitDescription}
                                    onChange={(e) => setCommitDescription(e.target.value)}
                                    placeholder="Brief description of changes"
                                    style={{ width: '100%' }}
                                />
                            </div>
                        </div>

                        <button
                            onClick={generateCommitMessage}
                            disabled={!commitType || !commitDescription}
                            style={{
                                background: (!commitType || !commitDescription) ? 'var(--bg-tertiary)' : 'var(--accent-gradient)',
                                color: 'white',
                                padding: 'var(--spacing-md) var(--spacing-xl)',
                                borderRadius: 'var(--radius-md)',
                                fontWeight: '600',
                                width: '100%',
                                marginBottom: 'var(--spacing-lg)',
                                opacity: (!commitType || !commitDescription) ? 0.5 : 1,
                            }}
                            className="hover-lift"
                        >
                            Generate Commit Message
                        </button>

                        {generatedCommit && (
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>
                                        Generated Commit Message
                                    </label>
                                    <CopyButton text={generatedCommit} />
                                </div>
                                <pre style={{
                                    background: 'var(--bg-secondary)',
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--success)',
                                    fontSize: 'var(--font-size-base)',
                                    color: 'var(--text-primary)',
                                }}>
                                    {generatedCommit}
                                </pre>
                                <div style={{
                                    marginTop: 'var(--spacing-md)',
                                    padding: 'var(--spacing-sm)',
                                    background: 'rgba(99, 102, 241, 0.1)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-xs)',
                                    color: 'var(--text-muted)',
                                }}>
                                    <strong>Tip:</strong> Following conventional commits helps maintain a clean git history and enables automated changelog generation.
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
