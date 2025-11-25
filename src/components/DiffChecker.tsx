import { useState } from 'react';

interface DiffLine {
    type: 'added' | 'removed' | 'unchanged' | 'modified';
    lineNumber1?: number;
    lineNumber2?: number;
    content: string;
}

export default function DiffChecker() {
    const [text1, setText1] = useState('');
    const [text2, setText2] = useState('');
    const [diff, setDiff] = useState<DiffLine[]>([]);
    const [stats, setStats] = useState({ added: 0, removed: 0, modified: 0, unchanged: 0 });

    const calculateDiff = () => {
        const lines1 = text1.split('\n');
        const lines2 = text2.split('\n');
        const result: DiffLine[] = [];
        const newStats = { added: 0, removed: 0, modified: 0, unchanged: 0 };

        const maxLength = Math.max(lines1.length, lines2.length);

        for (let i = 0; i < maxLength; i++) {
            const line1 = lines1[i];
            const line2 = lines2[i];

            if (line1 === undefined && line2 !== undefined) {
                // Line added in text2
                result.push({
                    type: 'added',
                    lineNumber2: i + 1,
                    content: line2,
                });
                newStats.added++;
            } else if (line1 !== undefined && line2 === undefined) {
                // Line removed from text1
                result.push({
                    type: 'removed',
                    lineNumber1: i + 1,
                    content: line1,
                });
                newStats.removed++;
            } else if (line1 === line2) {
                // Lines are the same
                result.push({
                    type: 'unchanged',
                    lineNumber1: i + 1,
                    lineNumber2: i + 1,
                    content: line1,
                });
                newStats.unchanged++;
            } else {
                // Lines are different
                result.push({
                    type: 'modified',
                    lineNumber1: i + 1,
                    lineNumber2: i + 1,
                    content: `- ${line1}\n+ ${line2}`,
                });
                newStats.modified++;
            }
        }

        setDiff(result);
        setStats(newStats);
    };

    const getLineStyle = (type: DiffLine['type']) => {
        const baseStyle = {
            padding: 'var(--spacing-xs) var(--spacing-sm)',
            borderLeft: '3px solid',
            marginBottom: '2px',
            fontFamily: 'monospace',
            fontSize: 'var(--font-size-sm)',
            lineHeight: '1.5',
        };

        switch (type) {
            case 'added':
                return {
                    ...baseStyle,
                    background: 'rgba(16, 185, 129, 0.1)',
                    borderLeftColor: 'var(--success)',
                    color: 'var(--success)',
                };
            case 'removed':
                return {
                    ...baseStyle,
                    background: 'rgba(239, 68, 68, 0.1)',
                    borderLeftColor: 'var(--error)',
                    color: 'var(--error)',
                };
            case 'modified':
                return {
                    ...baseStyle,
                    background: 'rgba(245, 158, 11, 0.1)',
                    borderLeftColor: 'var(--warning)',
                    color: 'var(--warning)',
                };
            case 'unchanged':
                return {
                    ...baseStyle,
                    background: 'transparent',
                    borderLeftColor: 'var(--border-color)',
                    color: 'var(--text-secondary)',
                };
        }
    };

    const clearAll = () => {
        setText1('');
        setText2('');
        setDiff([]);
        setStats({ added: 0, removed: 0, modified: 0, unchanged: 0 });
    };

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">Diff Checker</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Compare two text blocks line-by-line and see the differences
                </p>
            </div>

            <div className="tool-content">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                    <div>
                        <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                            Original Text
                        </label>
                        <textarea
                            value={text1}
                            onChange={(e) => setText1(e.target.value)}
                            placeholder="Enter original text..."
                            style={{
                                width: '100%',
                                minHeight: '200px',
                                fontFamily: 'monospace',
                                fontSize: 'var(--font-size-sm)',
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                            Modified Text
                        </label>
                        <textarea
                            value={text2}
                            onChange={(e) => setText2(e.target.value)}
                            placeholder="Enter modified text..."
                            style={{
                                width: '100%',
                                minHeight: '200px',
                                fontFamily: 'monospace',
                                fontSize: 'var(--font-size-sm)',
                            }}
                        />
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)' }}>
                    <button
                        onClick={calculateDiff}
                        style={{
                            flex: 1,
                            background: 'var(--accent-gradient)',
                            color: 'white',
                            padding: 'var(--spacing-md) var(--spacing-xl)',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: '600',
                        }}
                        className="hover-lift"
                    >
                        Compare
                    </button>
                    <button
                        onClick={clearAll}
                        style={{
                            background: 'var(--bg-tertiary)',
                            color: 'var(--text-secondary)',
                            padding: 'var(--spacing-md) var(--spacing-lg)',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: '500',
                            border: '1px solid var(--border-color)',
                        }}
                        className="hover-lift"
                    >
                        Clear
                    </button>
                </div>

                {diff.length > 0 && (
                    <div>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: 'var(--spacing-sm)',
                            marginBottom: 'var(--spacing-lg)',
                        }}>
                            <div className="glass-effect" style={{ padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                                <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--success)' }}>
                                    {stats.added}
                                </div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Added</div>
                            </div>
                            <div className="glass-effect" style={{ padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                                <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--error)' }}>
                                    {stats.removed}
                                </div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Removed</div>
                            </div>
                            <div className="glass-effect" style={{ padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                                <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--warning)' }}>
                                    {stats.modified}
                                </div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Modified</div>
                            </div>
                            <div className="glass-effect" style={{ padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                                <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--text-secondary)' }}>
                                    {stats.unchanged}
                                </div>
                                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Unchanged</div>
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--spacing-sm)' }}>
                                Differences
                            </h3>
                            <div style={{
                                background: 'var(--bg-secondary)',
                                padding: 'var(--spacing-md)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)',
                                maxHeight: '500px',
                                overflow: 'auto',
                            }}>
                                {diff.map((line, idx) => (
                                    <div key={idx} style={getLineStyle(line.type)}>
                                        <span style={{ opacity: 0.5, marginRight: 'var(--spacing-sm)', minWidth: '40px', display: 'inline-block' }}>
                                            {line.lineNumber1 || line.lineNumber2}
                                        </span>
                                        {line.type === 'added' && <span style={{ marginRight: 'var(--spacing-xs)' }}>+</span>}
                                        {line.type === 'removed' && <span style={{ marginRight: 'var(--spacing-xs)' }}>-</span>}
                                        {line.type === 'modified' && <span style={{ marginRight: 'var(--spacing-xs)' }}>~</span>}
                                        <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                                            {line.content}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{
                            marginTop: 'var(--spacing-md)',
                            padding: 'var(--spacing-sm)',
                            background: 'rgba(99, 102, 241, 0.1)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-md)',
                            fontSize: 'var(--font-size-xs)',
                            color: 'var(--text-muted)',
                        }}>
                            <strong>Legend:</strong> <span style={{ color: 'var(--success)' }}>+ Added</span> | <span style={{ color: 'var(--error)' }}>- Removed</span> | <span style={{ color: 'var(--warning)' }}>~ Modified</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
