import { useState } from 'react';
import CopyButton from './CopyButton';

type UtilityType = 'trim' | 'uppercase' | 'lowercase' | 'removeDuplicates' | 'slugify' | 'reverse' | 'count';

interface Utility {
    type: UtilityType;
    name: string;
    icon: string;
    description: string;
}

export default function StringUtilities() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [activeUtility, setActiveUtility] = useState<UtilityType | null>(null);
    const [stats, setStats] = useState({ words: 0, characters: 0, charactersNoSpaces: 0, lines: 0 });

    const utilities: Utility[] = [
        { type: 'trim', name: 'Trim', icon: '✂️', description: 'Remove leading/trailing whitespace' },
        { type: 'uppercase', name: 'Uppercase', icon: '⬆️', description: 'Convert to UPPERCASE' },
        { type: 'lowercase', name: 'Lowercase', icon: '⬇️', description: 'Convert to lowercase' },
        { type: 'removeDuplicates', name: 'Remove Duplicates', icon: '🔄', description: 'Remove duplicate lines' },
        { type: 'slugify', name: 'Slugify', icon: '🔗', description: 'Convert to URL-friendly slug' },
        { type: 'reverse', name: 'Reverse', icon: '↩️', description: 'Reverse the string' },
        { type: 'count', name: 'Count', icon: '🔢', description: 'Count words and characters' },
    ];

    const applyUtility = (type: UtilityType) => {
        setActiveUtility(type);
        let result = '';

        switch (type) {
            case 'trim':
                result = input.trim();
                break;
            case 'uppercase':
                result = input.toUpperCase();
                break;
            case 'lowercase':
                result = input.toLowerCase();
                break;
            case 'removeDuplicates':
                const lines = input.split('\n');
                const uniqueLines = [...new Set(lines)];
                result = uniqueLines.join('\n');
                break;
            case 'slugify':
                result = input
                    .toLowerCase()
                    .trim()
                    .replace(/[^\w\s-]/g, '')
                    .replace(/[\s_-]+/g, '-')
                    .replace(/^-+|-+$/g, '');
                break;
            case 'reverse':
                result = input.split('').reverse().join('');
                break;
            case 'count':
                const words = input.trim() ? input.trim().split(/\s+/).length : 0;
                const characters = input.length;
                const charactersNoSpaces = input.replace(/\s/g, '').length;
                const lineCount = input.split('\n').length;
                setStats({ words, characters, charactersNoSpaces, lines: lineCount });
                result = input; // Keep original for count
                break;
        }

        setOutput(result);
    };

    const clearAll = () => {
        setInput('');
        setOutput('');
        setActiveUtility(null);
        setStats({ words: 0, characters: 0, charactersNoSpaces: 0, lines: 0 });
    };

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">String Utilities</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Transform and analyze text with various string operations
                </p>
            </div>

            <div className="tool-content">
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Input Text
                    </label>
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter text to transform..."
                        style={{
                            width: '100%',
                            minHeight: '150px',
                            fontFamily: 'monospace',
                            fontSize: 'var(--font-size-sm)',
                        }}
                    />
                </div>

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Select Utility
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 'var(--spacing-sm)' }}>
                        {utilities.map((util) => (
                            <button
                                key={util.type}
                                onClick={() => applyUtility(util.type)}
                                style={{
                                    background: activeUtility === util.type ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                                    color: activeUtility === util.type ? 'white' : 'var(--text-secondary)',
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-sm)',
                                    border: activeUtility === util.type ? 'none' : '1px solid var(--border-color)',
                                    textAlign: 'left',
                                    cursor: 'pointer',
                                }}
                                className="hover-lift"
                                title={util.description}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', marginBottom: 'var(--spacing-xs)' }}>
                                    <span style={{ fontSize: 'var(--font-size-lg)' }}>{util.icon}</span>
                                    <strong>{util.name}</strong>
                                </div>
                                <div style={{ fontSize: 'var(--font-size-xs)', opacity: 0.8 }}>
                                    {util.description}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)' }}>
                    <button
                        onClick={clearAll}
                        style={{
                            background: 'var(--bg-tertiary)',
                            color: 'var(--text-secondary)',
                            padding: 'var(--spacing-sm) var(--spacing-lg)',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: '500',
                            border: '1px solid var(--border-color)',
                        }}
                        className="hover-lift"
                    >
                        Clear All
                    </button>
                </div>

                {activeUtility === 'count' && stats.words > 0 && (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                        gap: 'var(--spacing-md)',
                        marginBottom: 'var(--spacing-lg)',
                    }}>
                        <div className="glass-effect" style={{ padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--accent-primary)' }}>
                                {stats.words}
                            </div>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Words</div>
                        </div>
                        <div className="glass-effect" style={{ padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--accent-primary)' }}>
                                {stats.characters}
                            </div>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Characters</div>
                        </div>
                        <div className="glass-effect" style={{ padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--accent-primary)' }}>
                                {stats.charactersNoSpaces}
                            </div>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Chars (no spaces)</div>
                        </div>
                        <div className="glass-effect" style={{ padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--accent-primary)' }}>
                                {stats.lines}
                            </div>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Lines</div>
                        </div>
                    </div>
                )}

                {output && activeUtility !== 'count' && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                            <label style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>
                                Output
                            </label>
                            <CopyButton text={output} />
                        </div>
                        <pre style={{
                            background: 'var(--bg-secondary)',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-color)',
                            maxHeight: '300px',
                            overflow: 'auto',
                            fontSize: 'var(--font-size-sm)',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word',
                        }}>
                            {output}
                        </pre>
                    </div>
                )}

                {!output && !activeUtility && (
                    <div style={{
                        background: 'rgba(99, 102, 241, 0.1)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--spacing-lg)',
                        textAlign: 'center',
                        color: 'var(--text-muted)',
                    }}>
                        Enter text above and select a utility to transform it
                    </div>
                )}
            </div>
        </div>
    );
}
