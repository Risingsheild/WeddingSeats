import React from 'react';
import { Sparkles, AlertCircle, Table2 } from 'lucide-react';
import { colors, fonts, shadows, borderRadius } from '../styles/theme';

export default function ArrangeTab({
    guests,
    tables,
    assignmentLog,
    unassignedGuests,
    onAutoAssign,
    onClearAssignments,
    onStartDrag,
    onDropOnTable,
    onDragOver,
    draggedGuest,
}) {
    return (
        <div>
            {/* Action Buttons */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '16px',
                marginBottom: '32px',
            }}>
                <button
                    onClick={onAutoAssign}
                    disabled={guests.length === 0}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '16px 32px',
                        background: guests.length === 0
                            ? '#ddd'
                            : `linear-gradient(135deg, ${colors.primary.main} 0%, ${colors.primary.dark} 100%)`,
                        color: '#fff',
                        border: 'none',
                        borderRadius: borderRadius.pill,
                        fontSize: '16px',
                        fontWeight: 600,
                        cursor: guests.length === 0 ? 'not-allowed' : 'pointer',
                        boxShadow: shadows.button,
                        transition: 'transform 0.2s',
                    }}
                >
                    <Sparkles size={20} />
                    Auto-Assign Seats
                </button>
                <button
                    onClick={onClearAssignments}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '16px 32px',
                        background: colors.background.card,
                        color: colors.text.secondary,
                        border: `2px solid ${colors.border.main}`,
                        borderRadius: borderRadius.pill,
                        fontSize: '16px',
                        fontWeight: 600,
                        cursor: 'pointer',
                    }}
                >
                    Clear All
                </button>
            </div>

            {/* Assignment Log */}
            {assignmentLog.length > 0 && (
                <div style={{
                    background: colors.background.card,
                    borderRadius: '16px',
                    padding: '20px',
                    marginBottom: '24px',
                    boxShadow: shadows.card,
                }}>
                    <h3 style={{
                        fontFamily: fonts.heading,
                        fontSize: '18px',
                        color: colors.text.primary,
                        margin: '0 0 12px 0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                    }}>
                        <AlertCircle size={18} style={{ color: colors.primary.dark }} />
                        Assignment Log
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {assignmentLog.map((log, i) => (
                            <div key={i} style={{ color: colors.text.secondary, fontSize: '14px' }}>
                                {log}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Unassigned Guests */}
            {unassignedGuests.length > 0 && (
                <div style={{
                    background: 'linear-gradient(135deg, rgba(201,160,160,0.15) 0%, rgba(184,144,144,0.15) 100%)',
                    borderRadius: '16px',
                    padding: '20px',
                    marginBottom: '24px',
                    border: '2px solid #e0c8c8',
                }}>
                    <h3 style={{
                        fontFamily: fonts.heading,
                        fontSize: '18px',
                        color: colors.text.primary,
                        margin: '0 0 12px 0',
                    }}>
                        Unassigned Guests ({unassignedGuests.length})
                    </h3>
                    <p style={{ color: colors.text.muted, fontSize: '13px', margin: '0 0 12px 0' }}>
                        Drag guests to tables to assign them
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {unassignedGuests.map(g => (
                            <span
                                key={g.id}
                                draggable
                                onDragStart={() => onStartDrag(g.id)}
                                style={{
                                    padding: '10px 16px',
                                    background: draggedGuest === g.id ? 'rgba(122,138,106,0.3)' : '#fff',
                                    borderRadius: borderRadius.pill,
                                    fontSize: '14px',
                                    fontWeight: 500,
                                    color: colors.text.primary,
                                    border: draggedGuest === g.id
                                        ? `2px solid ${colors.secondary.main}`
                                        : '1px solid #e0c8c8',
                                    cursor: 'grab',
                                    userSelect: 'none',
                                    transition: 'all 0.2s',
                                    opacity: draggedGuest === g.id ? 0.7 : 1,
                                }}
                            >
                                {g.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Tables Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px',
            }}>
                {tables.map(table => (
                    <TableCard
                        key={table.id}
                        table={table}
                        guests={guests}
                        onDragOver={onDragOver}
                        onDrop={() => onDropOnTable(table.id)}
                        draggedGuest={draggedGuest}
                    />
                ))}
            </div>

            {tables.length === 0 && (
                <div style={{
                    background: colors.background.card,
                    borderRadius: borderRadius.large,
                    padding: '60px',
                    textAlign: 'center',
                    color: colors.text.light,
                }}>
                    <Table2 size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                    <p style={{ fontStyle: 'italic', margin: 0 }}>
                        No tables created yet. Add tables in the Tables tab first!
                    </p>
                </div>
            )}
        </div>
    );
}

function TableCard({ table, guests, onDragOver, onDrop, draggedGuest }) {
    return (
        <div
            onDragOver={onDragOver}
            onDrop={onDrop}
            style={{
                background: draggedGuest ? 'rgba(122,138,106,0.1)' : 'rgba(255,255,255,0.9)',
                borderRadius: borderRadius.large,
                padding: '24px',
                boxShadow: shadows.card,
                border: draggedGuest
                    ? `2px solid ${colors.secondary.main}`
                    : `2px solid ${colors.border.main}`,
                transition: 'all 0.2s',
                cursor: draggedGuest ? 'pointer' : 'default',
            }}
        >
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
            }}>
                <h3 style={{
                    fontFamily: fonts.heading,
                    fontSize: '22px',
                    color: colors.text.primary,
                    margin: 0,
                }}>
                    {table.name}
                </h3>
                <span style={{
                    padding: '6px 14px',
                    background: table.guests.length >= table.capacity
                        ? `linear-gradient(135deg, ${colors.accent.red} 0%, ${colors.accent.redDark} 100%)`
                        : `linear-gradient(135deg, ${colors.secondary.main} 0%, ${colors.secondary.dark} 100%)`,
                    color: '#fff',
                    borderRadius: borderRadius.pill,
                    fontSize: '13px',
                    fontWeight: 600,
                }}>
                    {table.guests.length} / {table.capacity}
                </span>
            </div>

            {/* Table Visual */}
            <TableVisualization
                capacity={table.capacity}
                guestIds={table.guests}
                guests={guests}
            />

            {/* Guest List */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
            }}>
                {table.guests.map(gId => {
                    const guest = guests.find(g => g.id === gId);
                    return guest ? (
                        <div
                            key={gId}
                            style={{
                                padding: '10px 14px',
                                background: colors.background.light,
                                borderRadius: borderRadius.small,
                                fontSize: '14px',
                                color: colors.text.primary,
                                fontWeight: 500,
                                border: `1px solid ${colors.border.main}`,
                            }}
                        >
                            {guest.name}
                        </div>
                    ) : null;
                })}
                {table.guests.length === 0 && (
                    <div style={{
                        padding: '20px',
                        textAlign: 'center',
                        color: colors.text.light,
                        fontStyle: 'italic',
                        fontSize: '14px',
                    }}>
                        No guests assigned
                    </div>
                )}
            </div>
        </div>
    );
}

function TableVisualization({ capacity, guestIds, guests }) {
    return (
        <div style={{
            position: 'relative',
            width: '160px',
            height: '160px',
            margin: '0 auto 20px',
        }}>
            {/* Table circle */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${colors.border.main} 0%, ${colors.border.dark} 100%)`,
                boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.1)',
            }} />

            {/* Guest seats */}
            {Array.from({ length: capacity }).map((_, i) => {
                const angle = (i / capacity) * 2 * Math.PI - Math.PI / 2;
                const x = 80 + 60 * Math.cos(angle) - 14;
                const y = 80 + 60 * Math.sin(angle) - 14;
                const guest = guests.find(g => g.id === guestIds[i]);

                return (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            left: x,
                            top: y,
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            background: guest
                                ? `linear-gradient(135deg, ${colors.primary.main} 0%, ${colors.primary.dark} 100%)`
                                : colors.border.light,
                            border: guest ? 'none' : `2px dashed ${colors.border.dark}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '11px',
                            fontWeight: 700,
                            color: guest ? '#fff' : colors.text.light,
                            boxShadow: guest ? shadows.button : 'none',
                        }}
                        title={guest?.name}
                    >
                        {guest ? guest.name.charAt(0).toUpperCase() : ''}
                    </div>
                );
            })}
        </div>
    );
}