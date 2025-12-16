import React from 'react';
import { UserPlus, Table2, Heart, Sparkles } from 'lucide-react';
import { colors, fonts, shadows, borderRadius } from '../styles/theme';

const tabs = [
    { id: 'guests', label: 'Guests', icon: UserPlus },
    { id: 'tables', label: 'Tables', icon: Table2 },
    { id: 'rules', label: 'Rules', icon: Heart },
    { id: 'arrange', label: 'Arrange', icon: Sparkles },
];

export default function TabNavigation({ activeTab, onTabChange }) {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '32px',
        }}>
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 24px',
                        border: 'none',
                        borderRadius: borderRadius.pill,
                        background: activeTab === tab.id
                            ? `linear-gradient(135deg, ${colors.primary.main} 0%, ${colors.primary.dark} 100%)`
                            : colors.background.card,
                        color: activeTab === tab.id ? '#fff' : colors.text.secondary,
                        fontFamily: fonts.body,
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: activeTab === tab.id ? shadows.button : shadows.light,
                    }}
                >
                    <tab.icon size={18} />
                    {tab.label}
                </button>
            ))}
        </div>
    );
}