import { useState } from 'react';
import { TEST_VECTOR, MANUAL_TEST_DATA } from '../data/aesConstants.js';

export default function InputPanel({
  mode, setMode,
  inputFormat, setInputFormat,
  inputValue, setInputValue,
  keyValue, setKeyValue,
  inputError, keyError,
  paddingInfo,
  onRun, onReset
}) {
  const handleLoadTestVector = () => {
    setMode('encrypt');
    setInputFormat('hex');
    setInputValue(TEST_VECTOR.plaintext);
    setKeyValue(TEST_VECTOR.key);
  };

  const handleLoadManualData = () => {
    setMode('encrypt');
    setInputFormat('hex');
    setInputValue(MANUAL_TEST_DATA.plaintext);
    setKeyValue(MANUAL_TEST_DATA.key);
  };

  return (
    <div className="panel input-panel">
      <div className="panel__title">
        <span className="panel__title-icon" style={{ background: 'var(--color-accent)' }}>&#9654;</span>
        Input Configuration
      </div>

      {/* Mode selector */}
      <div className="input-group">
        <label className="input-group__label">Mode</label>
        <div className="segmented-control">
          <button
            className={`segmented-control__btn ${mode === 'encrypt' ? 'segmented-control__btn--active' : ''}`}
            onClick={() => setMode('encrypt')}
          >
            Encrypt
          </button>
          <button
            className={`segmented-control__btn ${mode === 'decrypt' ? 'segmented-control__btn--active' : ''}`}
            onClick={() => setMode('decrypt')}
          >
            Decrypt
          </button>
        </div>
      </div>

      {/* Format selector (encrypt only) */}
      {mode === 'encrypt' && (
        <div className="input-group">
          <label className="input-group__label">Input Format</label>
          <div className="segmented-control">
            <button
              className={`segmented-control__btn ${inputFormat === 'text' ? 'segmented-control__btn--active' : ''}`}
              onClick={() => setInputFormat('text')}
            >
              Text
            </button>
            <button
              className={`segmented-control__btn ${inputFormat === 'hex' ? 'segmented-control__btn--active' : ''}`}
              onClick={() => setInputFormat('hex')}
            >
              Hex
            </button>
          </div>
        </div>
      )}

      {/* Input field */}
      <div className="input-group">
        <label className="input-group__label">
          {mode === 'encrypt' ? 'Plaintext' : 'Ciphertext'}
          {mode === 'encrypt' && inputFormat === 'text'
            ? ' (max 16 characters)'
            : ' (32 hex characters)'}
        </label>
        <input
          type="text"
          className={`input-group__field ${inputError ? 'input-group__field--error' : ''}`}
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder={
            mode === 'encrypt' && inputFormat === 'text'
              ? 'Masukkan teks (maks 16 karakter)...'
              : 'Masukkan 32 digit hex (0-9, A-F)...'
          }
          spellCheck={false}
          autoComplete="off"
          id="input-data"
        />
        {inputError && <div className="input-group__error">{inputError}</div>}
        {paddingInfo && !inputError && (
          <div className="padding-info">{paddingInfo}</div>
        )}
        {mode === 'encrypt' && inputFormat === 'hex' && !inputError && (
          <div className="input-group__hint">Format: 00112233445566778899AABBCCDDEEFF</div>
        )}
      </div>

      {/* Key field */}
      <div className="input-group">
        <label className="input-group__label">AES-128 Key (32 hex characters)</label>
        <input
          type="text"
          className={`input-group__field ${keyError ? 'input-group__field--error' : ''}`}
          value={keyValue}
          onChange={e => setKeyValue(e.target.value)}
          placeholder="Masukkan 32 digit hex key..."
          spellCheck={false}
          autoComplete="off"
          id="input-key"
        />
        {keyError && <div className="input-group__error">{keyError}</div>}
        {!keyError && (
          <div className="input-group__hint">Format: 000102030405060708090A0B0C0D0E0F</div>
        )}
      </div>

      {/* Action buttons */}
      <div className="button-row">
        <button className="btn btn--primary" onClick={onRun} id="btn-run">
          RUN AES
        </button>
        <button className="btn btn--secondary" onClick={onReset} id="btn-reset">
          RESET
        </button>
        <button className="btn btn--secondary" onClick={handleLoadTestVector} id="btn-test-vector">
          LOAD TEST VECTOR
        </button>
        <button className="btn btn--secondary" onClick={handleLoadManualData} id="btn-manual-data">
          LOAD MANUAL TEST DATA
        </button>
      </div>
    </div>
  );
}
