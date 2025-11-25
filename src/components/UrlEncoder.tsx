import { useState } from 'react';
import CopyButton from './CopyButton';

export default function UrlEncoder() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');
    const [encodeType, setEncodeType] = useState<'full' | 'component'>('component');

    const handleConvert = () => {
        try {
            if (mode === 'encode') {
                const encoded = encodeType === 'full'
                    ? encodeURI(input)
                    : encodeURIComponent(input);
                setOutput(encoded);
            } else {
                const decoded = decodeURIComponent(input);
                setOutput(decoded);
            }
        } catch (err) {
            setOutput('Error: Invalid input');
        }
    };

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">URL Encoder/Decoder</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Encode and decode URL strings
                </p>
            </div>

            <div className="tool-content">
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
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

                {mode === 'encode' && (
                    <div style={{ marginBottom: 'var(--spacing-md)' }}>
                        <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                            Encoding Type
                        </label>
                        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                            <button
                                onClick={() => setEncodeType('component')}
                                style={{
                                    flex: 1,
                                    background: encodeType === 'component' ? 'var(--accent-secondary)' : 'var(--bg-tertiary)',
                                    color: encodeType === 'component' ? 'white' : 'var(--text-secondary)',
                                    padding: 'var(--spacing-sm)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-sm)',
                                    border: encodeType === 'component' ? 'none' : '1px solid var(--border-color)',
                                }}
                            >
                                Component
                            </button>
                            <button
                                onClick={() => setEncodeType('full')}
                                style={{
                                    flex: 1,
                                    background: encodeType === 'full' ? 'var(--accent-secondary)' : 'var(--bg-tertiary)',
                                    color: encodeType === 'full' ? 'white' : 'var(--text-secondary)',
                                    padding: 'var(--spacing-sm)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-sm)',
                                    border: encodeType === 'full' ? 'none' : '1px solid var(--border-color)',
                                }}
                            >
                                Full URL
                            </button>
                        </div>
                        <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', marginTop: 'var(--spacing-xs)' }}>
                            Component: Encodes all special characters. Full URL: Preserves URL structure.
                        </p>
                    </div>
                )}

                <div style={{ marginBottom: 'var(--spacing-md)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Input
                    </label>
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={mode === 'encode' ? 'Enter URL to encode...' : 'Enter encoded URL to decode...'}
                        style={{
                            width: '100%',
                            minHeight: '120px',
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
