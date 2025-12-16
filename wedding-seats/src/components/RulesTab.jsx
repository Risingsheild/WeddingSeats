import React from 'react';
import { Heart, Plus, Trash2, Check, X } from 'lucide-react';
import { colors, fonts, shadows, borderRadius } from '../styles/theme';

export default function RulesTab({
    guests,
    rules,
    ruleType,
    rulePerson1,
    rulePerson2,
    onRuleTypeChange,
    onRulePerson1Change,
    onRulePerson2Change,
    onAddRule,
    onRemoveRule,
    getGuestName,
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
                marginBottom: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
            }}>
                <Heart size={24} style={{ color: colors.primary.dark }} />
                Seating Rules
            </h2>
            <p style={{ color: colors.text.muted, marginBottom: '24px', fontSize: '14px' }}>
                Define who should or shouldn't sit together
            </p>

            <div style={{
                display: 'flex',
                gap: '12px',
                marginBottom: '24px',
                flexWrap: 'wrap',
                alignItems: 'center',
            }}>
                <select
                    value={rulePerson1}
                    onChange={(e) => onRulePerson1Change(e.target.value)}
                    style={{
                        flex: '1 1 150px',
                        padding: '14px 16px',
                        border: `2px solid ${colors.border.main}`,
                        borderRadius: borderRadius.medium,
                        fontSize: '15px',
                        fontFamily: fonts.body,
                        outline: 'none',
                        background: '#fff',
                        color: colors.text.primary,
                    }}
                >
                    <option value="">Select guest...</option>
                    {guests.map(g => (
                        <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                </select>

                <div style={{
                    display: 'flex',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: `2px solid ${colors.border.main}`,
                }}>
                    <button
                        onClick={() => onRuleTypeChange('do')}
                        style={{
                            padding: '12px 18px',
                            border: 'none',
                            background: ruleType === 'do'
                                ? `linear-gradient(135deg, ${colors.secondary.main} 0%, ${colors.secondary.dark} 100%)`
                                : '#fff',
                            color: ruleType === 'do' ? '#fff' : colors.text.secondary,
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '13px',
                        }}
                    >
                        <Check size={16} />
                        Should
                    </button>
                    <button
                        onClick={() => onRuleTypeChange('dont')}
                        style={{
                            padding: '12px 18px',
                            border: 'none',
                            background: ruleType === 'dont'
                                ? `linear-gradient(135deg, ${colors.accent.red} 0%, ${colors.accent.redDark} 100%)`
                                : '#fff',
                            color: ruleType === 'dont' ? '#fff' : colors.text.secondary,
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '13px',
                        }}
                    >
                        <X size={16} />
                        Shouldn't
                    </button>
                </div>

                <span style={{ color: colors.text.muted, fontSize: '14px' }}>sit with</span>

                <select
                    value={rulePerson2}
                    onChange={(e) => onRulePerson2Change(e.target.value)}
                    style={{
                        flex: '1 1 150px',
                        padding: '14px 16px',
                        border: `2px solid ${colors.border.main}`,
                        borderRadius: borderRadius.medium,
                        fontSize: '15px',
                        fontFamily: fonts.body,
                        outline: 'none',
                        background: '#fff',
                        color: colors.text.primary,
                    }}
                >
                    <option value="">Select guest...</option>
                    {guests.filter(g => g.id !== parseInt(rulePerson1)).map(g => (
                        <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                </select>

                <button
                    onClick={onAddRule}
                    disabled={!rulePerson1 || !rulePerson2}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '14px 24px',
                        background: (!rulePerson1 || !rulePerson2)
                            ? '#ddd'
                            : `linear-gradient(135deg, ${colors.primary.dark} 0%, #a89079 100%)`,
                        color: '#fff',
                        border: 'none',
                        borderRadius: borderRadius.medium,
                        fontSize: '15px',
                        fontWeight: 600,
                        cursor: (!rulePerson1 || !rulePerson2) ? 'not-allowed' : 'pointer',
                    }}
                >
                    <Plus size={18} />
                    Add Rule
                </button>
            </div>

            {/* Rules grouped by person */}
            {guests.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {guests.map(guest => {
                        const guestRules = rules.filter(r => r.person1 === guest.id || r.person2 === guest.id);
                        if (guestRules.length === 0) return null;

                        return (
                            <div key={guest.id}>
                                <h3 style={{
                                    fontFamily: fonts.heading,
                                    fontSize: '16px',
                                    color: colors.text.primary,
                                    margin: '0 0 12px 0',
                                    paddingBottom: '8px',
                                    borderBottom: `2px solid ${colors.border.main}`,
                                }}>
                                    {guest.name}'s Rules
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {guestRules.map(rule => (
                                        <div
                                            key={rule.id}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                padding: '16px 20px',
                                                background: rule.type === 'do'
                                                    ? 'linear-gradient(135deg, rgba(138,154,122,0.1) 0%, rgba(122,138,106,0.1) 100%)'
                                                    : 'linear-gradient(135deg, rgba(201,160,160,0.1) 0%, rgba(184,144,144,0.1) 100%)',
                                                borderRadius: borderRadius.medium,
                                                border: `2px solid ${rule.type === 'do' ? '#c5d4b8' : '#e0c8c8'}`,
                                            }}
                                        >
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '12px',
                                                color: colors.text.primary,
                                                flex: 1,
                                            }}>
                                                {rule.type === 'do' ? (
                                                    <Check size={20} style={{ color: colors.secondary.dark }} />
                                                ) : (
                                                    <X size={20} style={{ color: colors.accent.redDark }} />
                                                )}
                                                <span style={{ fontWeight: 600 }}>
                                                    {rule.person1 === guest.id ? getGuestName(rule.person2) : getGuestName(rule.person1)}
                                                </span>
                                                <span style={{ color: colors.text.muted, fontSize: '14px' }}>
                                                    {rule.type === 'do' ? 'should sit with' : 'shouldn\'t sit with'}
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => onRemoveRule(rule.id)}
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
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: colors.text.light,
                    fontStyle: 'italic',
                }}>
                    No guests added yet. Add guests first to create rules!
                </div>
            )}

            {guests.length > 0 && rules.length === 0 && (
                <div style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: colors.text.light,
                    fontStyle: 'italic',
                }}>
                    No rules added yet. Add rules to guide the seating arrangement!
                </div>
            )}
        </div>
    );
}