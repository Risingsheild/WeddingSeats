import React, { useState, useRef } from 'react';
import Header from './components/Header';
import TabNavigation from './components/TabNavigation';
import GuestsTab from './components/GuestsTab';
import TablesTab from './components/TablesTab';
import RulesTab from './components/RulesTab';
import ArrangeTab from './components/ArrangeTab';
import ImportModal from './components/ImportModal';
import { parseCSV, extractGuestsFromCSV } from './utils/csvParser';
import { autoAssignSeats } from './utils/seatingAlgorithm';
import { colors, fonts } from './styles/theme';
import './styles/fonts.css';

export default function App() {
  // State management
  const [guests, setGuests] = useState([]);
  const [tables, setTables] = useState([
    { id: 1, name: 'Table 1', capacity: 8, guests: [] },
    { id: 2, name: 'Table 2', capacity: 8, guests: [] },
    { id: 3, name: 'Table 3', capacity: 8, guests: [] },
  ]);
  const [rules, setRules] = useState([]);
  const [activeTab, setActiveTab] = useState('guests');
  const [assignmentLog, setAssignmentLog] = useState([]);

  // Guest form state
  const [newGuestName, setNewGuestName] = useState('');

  // Table form state
  const [newTableName, setNewTableName] = useState('');
  const [newTableCapacity, setNewTableCapacity] = useState(8);

  // Rule form state
  const [ruleType, setRuleType] = useState('do');
  const [rulePerson1, setRulePerson1] = useState('');
  const [rulePerson2, setRulePerson2] = useState('');

  // Import modal state
  const [showImportModal, setShowImportModal] = useState(false);
  const [csvText, setCsvText] = useState('');
  const [importPreview, setImportPreview] = useState([]);
  const [nameColumn, setNameColumn] = useState(0);
  const fileInputRef = useRef(null);

  // Guest management
  const addGuest = () => {
    if (newGuestName.trim()) {
      setGuests([...guests, { id: Date.now(), name: newGuestName.trim() }]);
      setNewGuestName('');
    }
  };

  const removeGuest = (id) => {
    setGuests(guests.filter(g => g.id !== id));
    setRules(rules.filter(r => r.person1 !== id && r.person2 !== id));
    setTables(tables.map(t => ({
      ...t,
      guests: t.guests.filter(gId => gId !== id)
    })));
  };

  // Table management
  const addTable = () => {
    const name = newTableName.trim() || `Table ${tables.length + 1}`;
    setTables([...tables, {
      id: Date.now(),
      name,
      capacity: newTableCapacity,
      guests: []
    }]);
    setNewTableName('');
    setNewTableCapacity(8);
  };

  const removeTable = (id) => {
    setTables(tables.filter(t => t.id !== id));
  };

  // Rule management
  const addRule = () => {
    if (rulePerson1 && rulePerson2 && rulePerson1 !== rulePerson2) {
      const exists = rules.some(r =>
        (r.person1 === parseInt(rulePerson1) && r.person2 === parseInt(rulePerson2)) ||
        (r.person1 === parseInt(rulePerson2) && r.person2 === parseInt(rulePerson1))
      );
      if (!exists) {
        setRules([...rules, {
          id: Date.now(),
          type: ruleType,
          person1: parseInt(rulePerson1),
          person2: parseInt(rulePerson2)
        }]);
      }
      setRulePerson1('');
      setRulePerson2('');
    }
  };

  const removeRule = (id) => {
    setRules(rules.filter(r => r.id !== id));
  };

  // Utility functions
  const getGuestName = (id) => {
    const guest = guests.find(g => g.id === id);
    return guest ? guest.name : 'Unknown';
  };

  // Import functions
  const handleCSVInput = (text) => {
    setCsvText(text);
    if (text.trim()) {
      const parsed = parseCSV(text);
      setImportPreview(parsed);
      setNameColumn(0);
    } else {
      setImportPreview([]);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result;
        if (typeof text === 'string') {
          handleCSVInput(text);
        }
      };
      reader.readAsText(file);
    }
  };

  const confirmImport = () => {
    const newGuests = extractGuestsFromCSV(importPreview, nameColumn, guests);
    setGuests([...guests, ...newGuests]);
    setShowImportModal(false);
    setCsvText('');
    setImportPreview([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const closeImportModal = () => {
    setShowImportModal(false);
    setCsvText('');
    setImportPreview([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Seating arrangement functions
  const handleAutoAssign = () => {
    const result = autoAssignSeats(guests, tables, rules, getGuestName);
    setTables(result.newTables);
    setAssignmentLog(result.log);
  };

  const clearAssignments = () => {
    setTables(tables.map(t => ({ ...t, guests: [] })));
    setAssignmentLog([]);
  };

  const unassignedGuests = guests.filter(g =>
    !tables.some(t => t.guests.includes(g.id))
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: colors.background.gradient,
      fontFamily: fonts.body,
      padding: '24px',
    }}>
      <Header />

      <TabNavigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {activeTab === 'guests' && (
          <GuestsTab
            guests={guests}
            newGuestName={newGuestName}
            onNewGuestNameChange={setNewGuestName}
            onAddGuest={addGuest}
            onRemoveGuest={removeGuest}
            onOpenImport={() => setShowImportModal(true)}
          />
        )}

        {activeTab === 'tables' && (
          <TablesTab
            tables={tables}
            newTableName={newTableName}
            newTableCapacity={newTableCapacity}
            onNewTableNameChange={setNewTableName}
            onNewTableCapacityChange={setNewTableCapacity}
            onAddTable={addTable}
            onRemoveTable={removeTable}
          />
        )}

        {activeTab === 'rules' && (
          <RulesTab
            guests={guests}
            rules={rules}
            ruleType={ruleType}
            rulePerson1={rulePerson1}
            rulePerson2={rulePerson2}
            onRuleTypeChange={setRuleType}
            onRulePerson1Change={setRulePerson1}
            onRulePerson2Change={setRulePerson2}
            onAddRule={addRule}
            onRemoveRule={removeRule}
            getGuestName={getGuestName}
          />
        )}

        {activeTab === 'arrange' && (
          <ArrangeTab
            guests={guests}
            tables={tables}
            assignmentLog={assignmentLog}
            unassignedGuests={unassignedGuests}
            onAutoAssign={handleAutoAssign}
            onClearAssignments={clearAssignments}
            getGuestName={getGuestName}
          />
        )}
      </div>

      <div style={{
        marginTop: '40px',
        textAlign: 'center',
        color: colors.text.light,
        fontSize: '14px',
      }}>
        {guests.length} guests • {tables.length} tables • {rules.length} rules
      </div>

      <ImportModal
        isOpen={showImportModal}
        csvText={csvText}
        importPreview={importPreview}
        nameColumn={nameColumn}
        fileInputRef={fileInputRef}
        onClose={closeImportModal}
        onCSVTextChange={handleCSVInput}
        onFileUpload={handleFileUpload}
        onNameColumnChange={setNameColumn}
        onConfirmImport={confirmImport}
      />
    </div>
  );
}