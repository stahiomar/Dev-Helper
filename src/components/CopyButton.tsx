import { useState } from 'react';

interface CopyButtonProps {
    text: string;
    label?: string;
}

export default function CopyButton({ text, label = 'Copy' }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <button
            onClick={handleCopy}
            style={{
                background: copied ? 'var(--success)' : 'var(--accent-gradient)',
                color: 'white',
                padding: 'var(--spacing-sm) var(--spacing-md)',
                borderRadius: 'var(--radius-md)',
                fontWeight: '500',
                fontSize: 'var(--font-size-sm)',
                transition: 'all var(--transition-base)',
                boxShadow: copied ? 'none' : 'var(--shadow-md)',
            }}
            className="hover-lift"
        >
            {copied ? '✓ Copied!' : label}
        </button>
    );
}
