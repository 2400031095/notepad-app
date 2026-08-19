import { useState } from 'react';
import { useNotes } from '../hooks/useNotes';
import ConfirmDialog from '../components/ConfirmDialog';

export default function Settings() {
  const { theme, toggleTheme, settings, updateSettings, clearAllData } = useNotes();
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <div>
      <div className="page-title-row">
        <h2>⚙️ Settings</h2>
      </div>

      <div className="settings-section">
        <div className="settings-row">
          <div>
            <div className="settings-row-label">Theme</div>
            <div className="settings-row-desc">Switch between a soft light or cozy dark look.</div>
          </div>
          <div className="segmented">
            <button className={theme === 'light' ? 'active' : ''} onClick={() => theme !== 'light' && toggleTheme()}>
              ☀️ Light
            </button>
            <button className={theme === 'dark' ? 'active' : ''} onClick={() => theme !== 'dark' && toggleTheme()}>
              🌙 Dark
            </button>
          </div>
        </div>

        <div className="settings-row">
          <div>
            <div className="settings-row-label">Note card style</div>
            <div className="settings-row-desc">Choose a cozier or a more compact card layout.</div>
          </div>
          <div className="segmented">
            <button
              className={settings.cardStyle === 'cozy' ? 'active' : ''}
              onClick={() => updateSettings({ cardStyle: 'cozy' })}
            >
              Cozy
            </button>
            <button
              className={settings.cardStyle === 'compact' ? 'active' : ''}
              onClick={() => updateSettings({ cardStyle: 'compact' })}
            >
              Compact
            </button>
          </div>
        </div>

        <div className="settings-row">
          <div>
            <div className="settings-row-label">Font size</div>
            <div className="settings-row-desc">Adjust reading comfort across the app.</div>
          </div>
          <div className="segmented">
            {['sm', 'md', 'lg'].map((s) => (
              <button key={s} className={settings.fontSize === s ? 'active' : ''} onClick={() => updateSettings({ fontSize: s })}>
                {s.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-row">
          <div>
            <div className="settings-row-label">Decorative elements</div>
            <div className="settings-row-desc">Toggle the little hearts, sparkles, and paper clips.</div>
          </div>
          <button
            className={`switch ${settings.showDecorations ? 'on' : ''}`}
            onClick={() => updateSettings({ showDecorations: !settings.showDecorations })}
            aria-label="Toggle decorative elements"
          />
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-row" style={{ border: 'none' }}>
          <div>
            <div className="settings-row-label">Clear all local data</div>
            <div className="settings-row-desc">Removes every note, category, and preference from this device.</div>
          </div>
          <button className="btn btn-danger btn-sm" onClick={() => setConfirmClear(true)}>
            Clear data
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmClear}
        title="Clear all local data?"
        message="This deletes every note and category stored in this browser. This can't be undone."
        confirmLabel="Yes, clear everything"
        danger
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          clearAllData();
          setConfirmClear(false);
        }}
      />
    </div>
  );
}
