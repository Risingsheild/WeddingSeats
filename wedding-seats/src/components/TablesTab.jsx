import React from 'react';
import { Table2, Plus, Trash2, Users } from 'lucide-react';
import { colors, fonts, shadows, borderRadius } from '../styles/theme';

export default function TablesTab({
    tables,
    newTableName,
    newTableCapacity,
    onNewTableNameChange,
    onNewTableCapacityChange,
    onAddTable,
    onRemoveTable,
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
                <Table2 size={24} style={{ color: colors.primary.dark }} />
                Tables
            </h2>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
                <input
                    type="text"
                    value={newTableName}
                    onChange={(e) => onNewTableNameChange(e.target.value)}
                    placeholder="Table name (optional)"
                    style={{
                        flex: '1 1 200px',
                        padding: '14px 20px',
                        border: `2px solid ${colors.border.main}`,
                        borderRadius: borderRadius.medium,
                        fontSize: '15px',
                        fontFamily: fonts.body,
                        outline: 'none',
                    }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <label style={{ color: colors.text.secondary, fontSize: '14px' }}>Seats:</label>
                    <input
                        type="number"
                        value={newTableCapacity}
                        onChange={(e) => onNewTableCapacityChange(parseInt(e.target.value) || 8)}
                        min="1"
                        max="20"
                        style={{
                            width: '70px',
                            padding: '14px',
                            border: `2px solid ${colors.border.main}`,
                            borderRadius: borderRadius.medium,
                            fontSize: '15px',
                            fontFamily: fonts.body,
                            outline: 'none',
                            textAlign: 'center',
                        }}
                    />
                </div>
                <button
                    onClick={onAddTable}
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
                    }}
                >
                    <Plus size={18} />
                    Add Table
                </button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '16px',
            }}>
                {tables.map(table => (
                    <div
                        key={table.id}
                        style={{
                            padding: '20px',
                            background: colors.background.light,
                            borderRadius: '14px',
                            border: `2px solid ${colors.border.main}`,
                        }}
                    >
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '12px',
                        }}>
                            <h3 style={{
                                fontFamily: fonts.heading,
                                fontSize: '20px',
                                color: colors.text.primary,
                                margin: 0,
                            }}>
                                {table.name}
                            </h3>
                            <button
                                onClick={() => onRemoveTable(table.id)}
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
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: colors.text.muted,
                            fontSize: '14px',
                        }}>
                            <Users size={16} />
                            <span>{table.guests.length} / {table.capacity} seats</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}