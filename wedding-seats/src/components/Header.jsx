import React from 'react';
import { Heart } from 'lucide-react';
import { colors, fonts } from '../styles/theme';

export default function Header() {
    return (
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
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
    );
}