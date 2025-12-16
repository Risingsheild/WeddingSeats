import React from 'react';
import { FileSpreadsheet, X, Upload, Check } from 'lucide-react';
import { colors, fonts, shadows, borderRadius } from '../styles/theme';

export default function ImportModal({
    isOpen,
    csvText,
    importPreview,
    nameColumn,
    fileInputRef,
    onClose,
    onCSVTextChange,
    onFileUpload,
    onNameColumnChange,
    onConfirmImport,
}) {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(90, 74, 58, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
        }}>
            <div style={{
                background: colors.background.light,
                borderRadius: borderRadius.xlarge,
                padding: '32px',
                maxWidth: '600px',
                width: '100%',
                maxHeight: '80vh',
                overflow: 'auto',
                boxShadow: shadows.strong,
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '24px',
                }}>
                    <h2 style={{
                        fontFamily: fonts.heading,
                        fontSize: '28px',
                        color: colors.text.primary,
                        margin: 0,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                    }}>
                        <FileSpreadsheet size={24} style={{ color: colors.accent.blue }} />
                        Import from Google Sheets
                    </h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: colors.text.muted,
                            cursor: 'pointer',
                            padding: '8px',
                            display: 'flex',
                        }}
                    >
                        <X size={24} />
                    </button>
                </div>

                <div style={{
                    background: 'linear-gradient(135deg, rgba(122, 154, 170, 0.1) 0%, rgba(106, 138, 154, 0.1) 100%)',
                    borderRadius: borderRadius.medium,
                    padding: '16px',
                    marginBottom: '24px',
                    border: '1px solid #c5d4e0',
                }}>
                    <p style={{ color: colors.text.primary, fontSize: '14px', margin: '0 0 8px 0', fontWeight: 600 }}>
                        How to export from Google Sheets:
                    </p>
                    <ol style={{ color: colors.text.secondary, fontSize: '13px', margin: 0, paddingLeft: '20px', lineHeight: '1.8' }}>
                        <li>Open your Google Sheet with guest names</li>
                        <li>Go to <strong>File → Download → Comma-separated values (.csv)</strong></li>
                        <li>Upload the file below or copy/paste the contents</li>
                    </ol>
                </div>

                {/* File Upload */}
                <div style={{ marginBottom: '20px' }}>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".csv,.txt"
                        onChange={onFileUpload}
                        style={{ display: 'none' }}
                        id="csv-upload"
                    />
                    <label
                        htmlFor="csv-upload"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            padding: '20px',
                            border: '2px dashed #c5d4e0',
                            borderRadius: borderRadius.medium,
                            cursor: 'pointer',
                            color: colors.accent.blueDark,
                            fontWeight: 600,
                            transition: 'all 0.2s',
                            background: '#f8fbfc',
                        }}
                    >
                        <Upload size={24} />
                        Click to upload CSV file
                    </label>
                </div>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    marginBottom: '20px',
                }}>
                    <div style={{ flex: 1, height: '1px', background: colors.border.main }} />
                    <span style={{ color: colors.text.light, fontSize: '13px' }}>or paste CSV data</span>
                    <div style={{ flex: 1, height: '1px', background: colors.border.main }} />
                </div>

                {/* Paste Area */}
                <textarea
                    value={csvText}
                    onChange={(e) => onCSVTextChange(e.target.value)}
                    placeholder="Paste CSV content here...&#10;&#10;Example:&#10;Name,Email,Table&#10;John Smith,john@email.com,1&#10;Jane Doe,jane@email.com,2"
                    style={{
                        width: '100%',
                        height: '120px',
                        padding: '16px',
                        border: `2px solid ${colors.border.main}`,
                        borderRadius: borderRadius.medium,
                        fontSize: '14px',
                        fontFamily: 'monospace',
                        resize: 'vertical',
                        outline: 'none',
                        boxSizing: 'border-box',
                    }}
                />

                {/* Preview */}
                {importPreview.length > 0 && (
                    <div style={{ marginTop: '24px' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '12px',
                        }}>
                            <h3 style={{
                                fontFamily: fonts.heading,
                                fontSize: '18px',
                                color: colors.text.primary,
                                margin: 0,
                            }}>
                                Preview ({importPreview.length} rows)
                            </h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <label style={{ fontSize: '13px', color: colors.text.secondary }}>Name column:</label>
                                <select
                                    value={nameColumn}
                                    onChange={(e) => onNameColumnChange(parseInt(e.target.value))}
                                    style={{
                                        padding: '8px 12px',
                                        border: `2px solid ${colors.border.main}`,
                                        borderRadius: borderRadius.small,
                                        fontSize: '13px',
                                        background: '#fff',
                                    }}
                                >
                                    {importPreview[0]?.map((_, i) => (
                                        <option key={i} value={i}>Column {i + 1}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div style={{
                            background: '#fff',
                            border: `2px solid ${colors.border.main}`,
                            borderRadius: borderRadius.medium,
                            overflow: 'hidden',
                            maxHeight: '200px',
                            overflowY: 'auto',
                        }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <tbody>
                                    {importPreview.slice(0, 10).map((row, rowIndex) => (
                                        <tr key={rowIndex} style={{
                                            background: rowIndex === 0 ? '#f8f5f2' : '#fff',
                                        }}>
                                            {row.map((cell, cellIndex) => (
                                                <td
                                                    key={cellIndex}
                                                    style={{
                                                        padding: '10px 14px',
                                                        borderBottom: `1px solid ${colors.border.main}`,
                                                        fontSize: '13px',
                                                        color: cellIndex === nameColumn ? colors.text.primary : colors.text.muted,
                                                        fontWeight: cellIndex === nameColumn ? 600 : 400,
                                                        background: cellIndex === nameColumn ? 'rgba(122, 154, 170, 0.1)' : 'transparent',
                                                    }}
                                                >
                                                    {cell || '—'}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {importPreview.length > 10 && (
                                <div style={{
                                    padding: '10px',
                                    textAlign: 'center',
                                    color: colors.text.light,
                                    fontSize: '13px',
                                    background: '#f8f5f2',
                                }}>
                                    ...and {importPreview.length - 10} more rows
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: '12px',
                    marginTop: '24px',
                }}>
                    <button
                        onClick={onClose}
                        style={{
                            padding: '14px 24px',
                            background: '#fff',
                            color: colors.text.secondary,
                            border: `2px solid ${colors.border.main}`,
                            borderRadius: borderRadius.medium,
                            fontSize: '15px',
                            fontWeight: 600,
                            cursor: 'pointer',
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirmImport}
                        disabled={importPreview.length === 0}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '14px 24px',
                            background: importPreview.length === 0
                                ? '#ddd'
                                : `linear-gradient(135deg, ${colors.secondary.main} 0%, ${colors.secondary.dark} 100%)`,
                            color: '#fff',
                            border: 'none',
                            borderRadius: borderRadius.medium,
                            fontSize: '15px',
                            fontWeight: 600,
                            cursor: importPreview.length === 0 ? 'not-allowed' : 'pointer',
                        }}
                    >
                        <Check size={18} />
                        Import {importPreview.length > 0 ? `${importPreview.length} Guests` : ''}
                    </button>
                </div>
            </div>
        </div>
    );
}