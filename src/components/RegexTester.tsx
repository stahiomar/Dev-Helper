import { useState } from 'react';

export default function RegexTester() {
    const [pattern, setPattern] = useState('');
    const [flags, setFlags] = useState('g');
    const [testString, setTestString] = useState('');
    const [matches, setMatches] = useState<RegExpMatchArray[]>([]);
    const [error, setError] = useState('');

    const commonPatterns = [
        { name: 'Email', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}' },
        { name: 'URL', pattern: 'https?://[^\\s]+' },
        { name: 'Phone (US)', pattern: '\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}' },
        { name: 'Date (YYYY-MM-DD)', pattern: '\\d{4}-\\d{2}-\\d{2}' },
        { name: 'Hex Color', pattern: '#[0-9a-fA-F]{6}' },
        { name: 'IPv4', pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b' },
    ];

    const testRegex = () => {
        try {
            const regex = new RegExp(pattern, flags);
            const allMatches: RegExpMatchArray[] = [];
            let match;

            if (flags.includes('g')) {
                while ((match = regex.exec(testString)) !== null) {
                    allMatches.push(match);
                }
            } else {
                match = regex.exec(testString);
                if (match) allMatches.push(match);
            }

            setMatches(allMatches);
            setError('');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Invalid regex pattern');
            setMatches([]);
        }
    };

    const highlightMatches = () => {
        if (!testString || matches.length === 0) return testString;

        let result = testString;
        const highlights: { start: number; end: number }[] = [];

        matches.forEach(match => {
            if (match.index !== undefined) {
                highlights.push({ start: match.index, end: match.index + match[0].length });
            }
        });

        highlights.sort((a, b) => b.start - a.start);

        highlights.forEach(({ start, end }) => {
            result = result.slice(0, start) +
                `<mark style="background: var(--accent-primary); color: white; padding: 2px 4px; border-radius: 3px;">` +
                result.slice(start, end) +
                '</mark>' +
                result.slice(end);
        });

        return result;
    };

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">Regex Tester</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Test regular expressions with real-time matching
                </p>
            </div>

            <div className="tool-content">
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Regular Expression
                    </label>
                    <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                        <input
                            type="text"
                            value={pattern}
                            onChange={(e) => setPattern(e.target.value)}
                            placeholder="Enter regex pattern..."
                            style={{ flex: 1 }}
                        />
                        <input
                            type="text"
                            value={flags}
                            onChange={(e) => setFlags(e.target.value)}
                            placeholder="Flags"
                            style={{ width: '80px' }}
                        />
                        <button
                            onClick={testRegex}
                            style={{
                                background: 'var(--accent-gradient)',
                                color: 'white',
                                padding: 'var(--spacing-sm) var(--spacing-lg)',
                                borderRadius: 'var(--radius-md)',
                                fontWeight: '500',
                            }}
                            className="hover-lift"
                        >
                            Test
                        </button>
                    </div>
                    <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', marginTop: 'var(--spacing-xs)' }}>
                        Flags: g (global), i (case-insensitive), m (multiline), s (dotAll), u (unicode), y (sticky)
                    </p>
                </div>

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Common Patterns
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-sm)' }}>
                        {commonPatterns.map((p) => (
                            <button
                                key={p.name}
                                onClick={() => setPattern(p.pattern)}
                                style={{
                                    background: 'var(--bg-tertiary)',
                                    color: 'var(--text-secondary)',
                                    padding: 'var(--spacing-xs) var(--spacing-sm)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-xs)',
                                    border: '1px solid var(--border-color)',
                                }}
                                className="hover-lift"
                            >
                                {p.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Test String
                    </label>
                    <textarea
                        value={testString}
                        onChange={(e) => setTestString(e.target.value)}
                        placeholder="Enter text to test against the regex..."
                        style={{
                            width: '100%',
                            minHeight: '150px',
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
                        marginBottom: 'var(--spacing-md)',
                    }}>
                        <strong>Error:</strong> {error}
                    </div>
                )}

                {matches.length > 0 && (
                    <div>
                        <div style={{
                            background: 'var(--bg-secondary)',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--success)',
                            marginBottom: 'var(--spacing-md)',
                        }}>
                            <strong style={{ color: 'var(--success)' }}>
                                {matches.length} match{matches.length !== 1 ? 'es' : ''} found
                            </strong>
                        </div>

                        <div style={{
                            background: 'var(--bg-secondary)',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-color)',
                            fontSize: 'var(--font-size-sm)',
                            lineHeight: '1.8',
                            fontFamily: 'monospace',
                        }}
                            dangerouslySetInnerHTML={{ __html: highlightMatches() }}
                        />

                        <div style={{ marginTop: 'var(--spacing-md)' }}>
                            <h3 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--spacing-sm)' }}>Match Details</h3>
                            {matches.map((match, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        background: 'var(--bg-secondary)',
                                        padding: 'var(--spacing-sm)',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--border-color)',
                                        marginBottom: 'var(--spacing-sm)',
                                        fontSize: 'var(--font-size-sm)',
                                    }}
                                >
                                    <div><strong>Match {idx + 1}:</strong> "{match[0]}"</div>
                                    <div style={{ color: 'var(--text-muted)' }}>Position: {match.index}</div>
                                    {match.length > 1 && (
                                        <div style={{ marginTop: 'var(--spacing-xs)' }}>
                                            <strong>Groups:</strong> {match.slice(1).map((g, i) => `$${i + 1}: "${g}"`).join(', ')}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {testString && pattern && matches.length === 0 && !error && (
                    <div style={{
                        background: 'rgba(245, 158, 11, 0.1)',
                        border: '1px solid var(--warning)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--spacing-md)',
                        color: 'var(--warning)',
                    }}>
                        No matches found
                    </div>
                )}
            </div>
        </div>
    );
}
