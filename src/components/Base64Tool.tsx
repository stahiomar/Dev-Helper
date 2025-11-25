import { useState } from 'react';
import CopyButton from './CopyButton';

export default function Base64Tool() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');
    const [error, setError] = useState('');

    const handleConvert = () => {
        try {
            if (mode === 'encode') {
                const encoded = btoa(input);
                setOutput(encoded);
            } else {
                const decoded = atob(input);
                setOutput(decoded);
            }
            setError('');
        } catch (err) {
            setError('Invalid input for ' + mode);
            setOutput('');
        }
    };

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">Base64 Encoder/Decoder</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Encode and decode Base64 strings
                </p>
            </div>

            <div className="tool-content">
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)' }}>
                    <button
                        onClick={() => setMode('encode')}
                        style={{
                            flex: 1,
                            background: mode === 'encode' ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                            color: mode === 'encode' ? 'white' : 'var(--text-secondary)',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: '500',
                            border: mode === 'encode' ? 'none' : '1px solid var(--border-color)',
                        }}
                        className="hover-lift"
                    >
                        Encode
                    </button>
                    <button
                        onClick={() => setMode('decode')}
                        style={{
                            flex: 1,
                            background: mode === 'decode' ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                            color: mode === 'decode' ? 'white' : 'var(--text-secondary)',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: '500',
                            border: mode === 'decode' ? 'none' : '1px solid var(--border-color)',
                        }}
                        className="hover-lift"
                    >
                        Decode
                    </button>
                </div>

                <div style={{ marginBottom: 'var(--spacing-md)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Input
                    </label>
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Enter Base64 to decode...'}
                        style={{
                            width: '100%',
                            minHeight: '150px',
                            fontFamily: 'monospace',
                            fontSize: 'var(--font-size-sm)',
                        }}
                    />
                </div>

                <button
                    onClick={handleConvert}
                    style={{
                        background: 'var(--accent-gradient)',
                        color: 'white',
                        padding: 'var(--spacing-md) var(--spacing-xl)',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: '600',
                        width: '100%',
                        marginBottom: 'var(--spacing-md)',
                    }}
                    className="hover-lift"
                >
                    {mode === 'encode' ? 'Encode' : 'Decode'}
                </button>

                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid var(--error)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--spacing-md)',
                        color: 'var(--error)',
                        marginBottom: 'var(--spacing-md)',
                    }}>
                        <strong>Error:</strong> {error}
                    </div>
                )}

                {output && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                            <label style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>Output</label>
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
                            wordBreak: 'break-all',
                        }}>
                            {output}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
}
