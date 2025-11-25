import { useState } from 'react';
import CopyButton from './CopyButton';

export default function JsonFormatter() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [error, setError] = useState('');
    const [isBeautified, setIsBeautified] = useState(true);

    const formatJson = (beautify: boolean) => {
        try {
            const parsed = JSON.parse(input);
            const formatted = beautify
                ? JSON.stringify(parsed, null, 2)
                : JSON.stringify(parsed);
            setOutput(formatted);
            setError('');
            setIsBeautified(beautify);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Invalid JSON');
            setOutput('');
        }
    };

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">JSON Formatter</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Validate, beautify, and minify JSON data
                </p>
            </div>

            <div className="tool-content">
                <div className="input-section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                        <label style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>Input JSON</label>
                        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                            <button
                                onClick={() => formatJson(true)}
                                style={{
                                    background: isBeautified ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                                    color: 'white',
                                    padding: 'var(--spacing-xs) var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-sm)',
                                }}
                            >
                                Beautify
                            </button>
                            <button
                                onClick={() => formatJson(false)}
                                style={{
                                    background: !isBeautified && output ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                                    color: 'white',
                                    padding: 'var(--spacing-xs) var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-sm)',
                                }}
                            >
                                Minify
                            </button>
                        </div>
                    </div>
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder='{"name": "example", "value": 123}'
                        style={{
                            width: '100%',
                            minHeight: '200px',
                            fontFamily: 'monospace',
                            fontSize: 'var(--font-size-sm)',
                        }}
                    />
                </div>

                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid var(--error)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--spacing-md)',
                        color: 'var(--error)',
                        marginTop: 'var(--spacing-md)',
                    }}>
                        <strong>Error:</strong> {error}
                    </div>
                )}

                {output && (
                    <div className="output-section" style={{ marginTop: 'var(--spacing-md)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                            <label style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>
                                Output ({isBeautified ? 'Beautified' : 'Minified'})
                            </label>
                            <CopyButton text={output} />
                        </div>
                        <pre style={{
                            background: 'var(--bg-secondary)',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-color)',
                            maxHeight: '400px',
                            overflow: 'auto',
                            fontSize: 'var(--font-size-sm)',
                        }}>
                            {output}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
}
