import { useState } from 'react';
import CopyButton from './CopyButton';

type ColorScheme = 'complementary' | 'analogous' | 'triadic' | 'monochromatic';

interface Color {
    hex: string;
    rgb: string;
    hsl: string;
}

export default function ColorPalette() {
    const [baseColor, setBaseColor] = useState('#6366f1');
    const [scheme, setScheme] = useState<ColorScheme>('complementary');
    const [palette, setPalette] = useState<Color[]>([]);

    const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    };

    const rgbToHsl = (r: number, g: number, b: number): { h: number; s: number; l: number } => {
        r /= 255;
        g /= 255;
        b /= 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h = 0, s = 0;
        const l = (max + min) / 2;

        if (max !== min) {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }

        return { h: h * 360, s: s * 100, l: l * 100 };
    };

    const hslToRgb = (h: number, s: number, l: number): { r: number; g: number; b: number } => {
        h /= 360;
        s /= 100;
        l /= 100;
        let r, g, b;

        if (s === 0) {
            r = g = b = l;
        } else {
            const hue2rgb = (p: number, q: number, t: number) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1 / 6) return p + (q - p) * 6 * t;
                if (t < 1 / 2) return q;
                if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                return p;
            };

            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1 / 3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1 / 3);
        }

        return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
    };

    const rgbToHex = (r: number, g: number, b: number): string => {
        return '#' + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    };

    const generatePalette = () => {
        const rgb = hexToRgb(baseColor);
        const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
        const colors: Color[] = [];

        const createColor = (h: number, s: number, l: number): Color => {
            const rgb = hslToRgb(h, s, l);
            const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
            return {
                hex,
                rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
                hsl: `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`
            };
        };

        switch (scheme) {
            case 'complementary':
                colors.push(createColor(hsl.h, hsl.s, hsl.l));
                colors.push(createColor((hsl.h + 180) % 360, hsl.s, hsl.l));
                colors.push(createColor(hsl.h, hsl.s, Math.max(hsl.l - 20, 10)));
                colors.push(createColor((hsl.h + 180) % 360, hsl.s, Math.max(hsl.l - 20, 10)));
                colors.push(createColor(hsl.h, hsl.s, Math.min(hsl.l + 20, 90)));
                break;

            case 'analogous':
                for (let i = -2; i <= 2; i++) {
                    colors.push(createColor((hsl.h + i * 30 + 360) % 360, hsl.s, hsl.l));
                }
                break;

            case 'triadic':
                colors.push(createColor(hsl.h, hsl.s, hsl.l));
                colors.push(createColor((hsl.h + 120) % 360, hsl.s, hsl.l));
                colors.push(createColor((hsl.h + 240) % 360, hsl.s, hsl.l));
                colors.push(createColor(hsl.h, hsl.s, Math.max(hsl.l - 15, 10)));
                colors.push(createColor(hsl.h, hsl.s, Math.min(hsl.l + 15, 90)));
                break;

            case 'monochromatic':
                for (let i = 0; i < 5; i++) {
                    const lightness = 20 + (i * 15);
                    colors.push(createColor(hsl.h, hsl.s, lightness));
                }
                break;
        }

        setPalette(colors);
    };

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">Color Palette Generator</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Generate beautiful color schemes from a base color
                </p>
            </div>

            <div className="tool-content">
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Base Color
                    </label>
                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                        <input
                            type="color"
                            value={baseColor}
                            onChange={(e) => setBaseColor(e.target.value)}
                            style={{
                                width: '80px',
                                height: '50px',
                                border: '2px solid var(--border-color)',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                            }}
                        />
                        <input
                            type="text"
                            value={baseColor}
                            onChange={(e) => setBaseColor(e.target.value)}
                            placeholder="#6366f1"
                            style={{ flex: 1 }}
                        />
                    </div>
                </div>

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                        Color Scheme
                    </label>
                    <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
                        {(['complementary', 'analogous', 'triadic', 'monochromatic'] as ColorScheme[]).map((s) => (
                            <button
                                key={s}
                                onClick={() => setScheme(s)}
                                style={{
                                    background: scheme === s ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                                    color: scheme === s ? 'white' : 'var(--text-secondary)',
                                    padding: 'var(--spacing-sm) var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-sm)',
                                    textTransform: 'capitalize',
                                    border: scheme === s ? 'none' : '1px solid var(--border-color)',
                                }}
                                className="hover-lift"
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={generatePalette}
                    style={{
                        background: 'var(--accent-gradient)',
                        color: 'white',
                        padding: 'var(--spacing-md) var(--spacing-xl)',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: '600',
                        fontSize: 'var(--font-size-base)',
                        width: '100%',
                        marginBottom: 'var(--spacing-lg)',
                    }}
                    className="hover-lift"
                >
                    Generate Palette
                </button>

                {palette.length > 0 && (
                    <div>
                        <h3 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--spacing-md)' }}>
                            Generated Palette
                        </h3>
                        <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
                            {palette.map((color, idx) => (
                                <div
                                    key={idx}
                                    className="glass-effect hover-lift"
                                    style={{
                                        padding: 'var(--spacing-md)',
                                        borderRadius: 'var(--radius-lg)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--spacing-md)',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: '80px',
                                            height: '80px',
                                            background: color.hex,
                                            borderRadius: 'var(--radius-md)',
                                            boxShadow: `0 4px 12px ${color.hex}40`,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'grid', gap: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <code style={{ color: 'var(--text-primary)' }}>{color.hex}</code>
                                                <CopyButton text={color.hex} label="Copy HEX" />
                                            </div>
                                            <div style={{ color: 'var(--text-muted)' }}>{color.rgb}</div>
                                            <div style={{ color: 'var(--text-muted)' }}>{color.hsl}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
