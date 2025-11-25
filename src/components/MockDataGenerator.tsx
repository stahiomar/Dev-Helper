import { useState } from 'react';
import CopyButton from './CopyButton';

type DataType = 'name' | 'email' | 'phone' | 'address' | 'date' | 'uuid' | 'number' | 'lorem';

interface MockDataOption {
    type: DataType;
    label: string;
    icon: string;
}

export default function MockDataGenerator() {
    const [dataType, setDataType] = useState<DataType>('name');
    const [count, setCount] = useState(5);
    const [output, setOutput] = useState<string[]>([]);
    const [format, setFormat] = useState<'array' | 'json' | 'csv'>('array');

    const dataTypes: MockDataOption[] = [
        { type: 'name', label: 'Names', icon: '👤' },
        { type: 'email', label: 'Emails', icon: '📧' },
        { type: 'phone', label: 'Phone Numbers', icon: '📱' },
        { type: 'address', label: 'Addresses', icon: '🏠' },
        { type: 'date', label: 'Dates', icon: '📅' },
        { type: 'uuid', label: 'UUIDs', icon: '🔑' },
        { type: 'number', label: 'Numbers', icon: '🔢' },
        { type: 'lorem', label: 'Lorem Ipsum', icon: '📝' },
    ];

    const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
    const streets = ['Main St', 'Oak Ave', 'Maple Dr', 'Cedar Ln', 'Pine Rd', 'Elm St', 'Washington Blvd', 'Park Ave', 'Lake Dr', 'Hill Rd'];
    const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'];
    const states = ['NY', 'CA', 'IL', 'TX', 'AZ', 'PA', 'FL', 'OH', 'NC', 'MI'];
    const loremWords = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua'];

    const random = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
    const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

    const generateUUID = () => {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    };

    const generateData = (type: DataType): string => {
        switch (type) {
            case 'name':
                return `${random(firstNames)} ${random(lastNames)}`;
            case 'email':
                const name = `${random(firstNames).toLowerCase()}.${random(lastNames).toLowerCase()}`;
                const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'example.com'];
                return `${name}@${random(domains)}`;
            case 'phone':
                return `+1 (${randomInt(200, 999)}) ${randomInt(200, 999)}-${randomInt(1000, 9999)}`;
            case 'address':
                return `${randomInt(100, 9999)} ${random(streets)}, ${random(cities)}, ${random(states)} ${randomInt(10000, 99999)}`;
            case 'date':
                const year = randomInt(2020, 2024);
                const month = String(randomInt(1, 12)).padStart(2, '0');
                const day = String(randomInt(1, 28)).padStart(2, '0');
                return `${year}-${month}-${day}`;
            case 'uuid':
                return generateUUID();
            case 'number':
                return String(randomInt(1, 10000));
            case 'lorem':
                const wordCount = randomInt(10, 20);
                const words = Array.from({ length: wordCount }, () => random(loremWords));
                return words.join(' ') + '.';
            default:
                return '';
        }
    };

    const handleGenerate = () => {
        const data = Array.from({ length: count }, () => generateData(dataType));
        setOutput(data);
    };

    const formatOutput = (): string => {
        if (output.length === 0) return '';

        switch (format) {
            case 'array':
                return output.map((item, idx) => `${idx + 1}. ${item}`).join('\n');
            case 'json':
                return JSON.stringify(output, null, 2);
            case 'csv':
                return output.join('\n');
            default:
                return output.join('\n');
        }
    };

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">Mock Data Generator</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Generate realistic mock data for testing and development
                </p>
            </div>

            <div className="tool-content">
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Data Type
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 'var(--spacing-sm)' }}>
                        {dataTypes.map((dt) => (
                            <button
                                key={dt.type}
                                onClick={() => setDataType(dt.type)}
                                style={{
                                    background: dataType === dt.type ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                                    color: dataType === dt.type ? 'white' : 'var(--text-secondary)',
                                    padding: 'var(--spacing-sm)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-sm)',
                                    border: dataType === dt.type ? 'none' : '1px solid var(--border-color)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--spacing-xs)',
                                    justifyContent: 'center',
                                }}
                                className="hover-lift"
                            >
                                <span>{dt.icon}</span>
                                <span>{dt.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
                    <div>
                        <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                            Count
                        </label>
                        <input
                            type="number"
                            min="1"
                            max="100"
                            value={count}
                            onChange={(e) => setCount(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
                            style={{ width: '100%' }}
                        />
                    </div>

                    <div>
                        <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                            Output Format
                        </label>
                        <select
                            value={format}
                            onChange={(e) => setFormat(e.target.value as 'array' | 'json' | 'csv')}
                            style={{ width: '100%' }}
                        >
                            <option value="array">Numbered List</option>
                            <option value="json">JSON Array</option>
                            <option value="csv">CSV (one per line)</option>
                        </select>
                    </div>
                </div>

                <button
                    onClick={handleGenerate}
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
                    Generate Mock Data
                </button>

                {output.length > 0 && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                            <label style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>
                                Generated Data ({output.length} items)
                            </label>
                            <CopyButton text={formatOutput()} />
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
                            {formatOutput()}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
}
