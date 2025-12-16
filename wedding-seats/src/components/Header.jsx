import React from 'react';
import { Heart, Download, RotateCcw } from 'lucide-react';
import { colors, fonts, borderRadius, shadows } from '../styles/theme';

export default function Header({ onExportCSV, onReset }) {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '20px',
        }}>
            <div style={{ textAlign: 'center', flex: 1, minWidth: '300px' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    marginBottom: '8px'
                }}>
                    <Heart size={28} style={{ color: colors.primary.main, fill: colors.primary.main }} />
                    <h1 style={{
                        fontFamily: fonts.heading,
                        fontSize: '42px',
                        fontWeight: 600,
                        color: colors.text.primary,
                        margin: 0,
                        letterSpacing: '2px',
                    }}>
                        Seating Arrangement
                    </h1>
                    <Heart size={28} style={{ color: colors.primary.main, fill: colors.primary.main }} />
                </div>
                <p style={{
                    color: colors.text.muted,
                    fontSize: '15px',
                    fontStyle: 'italic',
                    margin: 0
                }}>
                    Create the perfect arrangement for your special day
                </p>
            </div>

            <div style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
                justifyContent: 'center',
            }}>
                <button
                    onClick={onExportCSV}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 20px',
                        background: `linear-gradient(135deg, ${colors.secondary.main} 0%, ${colors.secondary.dark} 100%)`,
                        color: '#fff',
                        border: 'none',
                        borderRadius: borderRadius.pill,
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        boxShadow: shadows.button,
                        transition: 'transform 0.2s',
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    <Download size={18} />
                    Export to CSV
                </button>
                <button
                    onClick={onReset}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 20px',
                        background: colors.background.card,
                        color: colors.accent.red,
                        border: `2px solid ${colors.accent.red}`,
                        borderRadius: borderRadius.pill,
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.background = colors.accent.red;
                        e.target.style.color = '#fff';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.background = colors.background.card;
                        e.target.style.color = colors.accent.red;
                    }}
                >
                    <RotateCcw size={18} />
                    Reset
                </button>
            </div>
        </div>
    );
}