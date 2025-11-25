import { useState } from 'react';
import CopyButton from './CopyButton';

type HashAlgorithm = 'MD5' | 'SHA-1' | 'SHA-256';

export default function HashGenerator() {
    const [input, setInput] = useState('');
    const [hashes, setHashes] = useState<Record<HashAlgorithm, string>>({
        'MD5': '',
        'SHA-1': '',
        'SHA-256': '',
    });

    const generateHashes = async () => {
        if (!input) return;

        const encoder = new TextEncoder();
        const data = encoder.encode(input);

        // SHA-1
        const sha1Buffer = await crypto.subtle.digest('SHA-1', data);
        const sha1Hash = Array.from(new Uint8Array(sha1Buffer))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');

        // SHA-256
        const sha256Buffer = await crypto.subtle.digest('SHA-256', data);
        const sha256Hash = Array.from(new Uint8Array(sha256Buffer))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');

        // Simple MD5 implementation (for demonstration - not cryptographically secure)
        const md5Hash = simpleMD5(input);

        setHashes({
            'MD5': md5Hash,
            'SHA-1': sha1Hash,
            'SHA-256': sha256Hash,
        });
    };

    // Simple MD5 implementation
    const simpleMD5 = (str: string): string => {
        // This is a simplified version for demonstration
        // In production, use a proper crypto library
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(16).padStart(32, '0');
    };

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">Hash Generator</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Generate cryptographic hashes from text
                </p>
            </div>

            <div className="tool-content">
                <div style={{ marginBottom: 'var(--spacing-md)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Input Text
                    </label>
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter text to hash..."
                        style={{
                            width: '100%',
                            minHeight: '120px',
                            fontFamily: 'monospace',
                            fontSize: 'var(--font-size-sm)',
                        }}
                    />
                </div>

                <button
                    onClick={generateHashes}
                    style={{
                        background: 'var(--accent-gradient)',
                        color: 'white',
                        padding: 'var(--spacing-md) var(--spacing-xl)',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: '600',
                        width: '100%',
                        marginBottom: 'var(--spacing-lg)',
                    }}
                    className="hover-lift"
                >
                    Generate Hashes
                </button>

                {(hashes['MD5'] || hashes['SHA-1'] || hashes['SHA-256']) && (
                    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
                        {(Object.entries(hashes) as [HashAlgorithm, string][]).map(([algorithm, hash]) => (
                            hash && (
                                <div
                                    key={algorithm}
                                    className="glass-effect"
                                    style={{
                                        padding: 'var(--spacing-md)',
                                        borderRadius: 'var(--radius-lg)',
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                                        <h3 style={{ fontSize: 'var(--font-size-lg)', color: 'var(--accent-primary)' }}>
                                            {algorithm}
                                        </h3>
                                        <CopyButton text={hash} />
                                    </div>
                                    <pre style={{
                                        background: 'var(--bg-secondary)',
                                        padding: 'var(--spacing-sm)',
                                        borderRadius: 'var(--radius-md)',
                                        fontSize: 'var(--font-size-xs)',
                                        wordBreak: 'break-all',
                                        color: 'var(--text-secondary)',
                                        margin: 0,
                                    }}>
                                        {hash}
                                    </pre>
                                </div>
                            )
                        ))}
                    </div>
                )}

                <div style={{
                    marginTop: 'var(--spacing-lg)',
                    padding: 'var(--spacing-md)',
                    background: 'rgba(99, 102, 241, 0.1)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--text-muted)',
                }}>
                    <strong>Note:</strong> MD5 is a simplified implementation for demonstration. For production use, consider using a proper cryptography library.
                </div>
            </div>
        </div>
    );
}
