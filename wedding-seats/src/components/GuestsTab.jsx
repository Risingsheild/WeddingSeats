import React from 'react';
import { Users, Plus, Trash2, FileSpreadsheet } from 'lucide-react';
import { colors, fonts, shadows, borderRadius } from '../styles/theme';

export default function GuestsTab({
    guests,
    newGuestName,
    onNewGuestNameChange,
    onAddGuest,
    onRemoveGuest,
    onOpenImport
}) {
    return (
        <div style={{
            background: colors.background.card,
            borderRadius: borderRadius.large,
            padding: '32px',
            boxShadow: shadows.card,
        }}>
            <h2 style={{
                fontFamily: fonts.heading,
                fontSize: '28px',
                color: colors.text.primary,
                marginTop: 0,
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
            }}>
                <Users size={24} style={{ color: colors.primary.dark }} />
                Guest List
                <span style={{
                    fontSize: '14px',
                    fontFamily: fonts.body,
                    background: colors.border.light,
                    padding: '4px 12px',
                    borderRadius: borderRadius.pill,
                    color: colors.text.muted,
                }}>
                    {guests.length} guests
                </span>
            </h2>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                <input
                    type="text"
                    value={newGuestName}
                    onChange={(e) => onNewGuestNameChange(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && onAddGuest()}
                    placeholder="Enter guest name..."
                    style={{
                        flex: 1,
                        padding: '14px 20px',
                        border: `2px solid ${colors.border.main}`,
                        borderRadius: borderRadius.medium,
                        fontSize: '15px',
                        fontFamily: fonts.body,
                        outline: 'none',
                        transition: 'border-color 0.2s',
                    }}
                />
                <button
                    onClick={onAddGuest}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '14px 24px',
                        background: `linear-gradient(135deg, ${colors.secondary.main} 0%, ${colors.secondary.dark} 100%)`,
                        color: '#fff',
                        border: 'none',
                        borderRadius: borderRadius.medium,
                        fontSize: '15px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'transform 0.2s',
                    }}
                >
                    <Plus size={18} />
                    Add
                </button>
                <button
                    onClick={onOpenImport}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '14px 24px',
                        background: `linear-gradient(135deg, ${colors.accent.blue} 0%, ${colors.accent.blueDark} 100%)`,
                        color: '#fff',
                        border: 'none',
                        borderRadius: borderRadius.medium,
                        fontSize: '15px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'transform 0.2s',
                    }}
                >
                    <FileSpreadsheet size={18} />
                    Import
                </button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '12px',
            }}>
                {guests.map(guest => (
                    <div
                        key={guest.id}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '14px 18px',
                            background: colors.background.light,
                            borderRadius: '10px',
                            border: `1px solid ${colors.border.main}`,
                        }}
                    >
                        <span style={{ color: colors.text.primary, fontWeight: 500 }}>
                            {guest.name}
                        </span>
                        <button
                            onClick={() => onRemoveGuest(guest.id)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: colors.accent.red,
                                cursor: 'pointer',
                                padding: '4px',
                                display: 'flex',
                            }}
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
            </div>

            {guests.length === 0 && (
                <div style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: colors.text.light,
                    fontStyle: 'italic',
                }}>
                    No guests added yet. Start adding your guest list above!
                </div>
            )}
        </div>
    );
}