import { useState, useMemo } from 'react';
import Header from './components/Header.jsx';
import InputPanel from './components/InputPanel.jsx';
import OutputPanel from './components/OutputPanel.jsx';
import SummaryPanel from './components/SummaryPanel.jsx';
import AlgorithmNotes from './components/AlgorithmNotes.jsx';
import KeyExpansionPanel from './components/KeyExpansionPanel.jsx';
import RoundTracePanel from './components/RoundTracePanel.jsx';
import TestVectorPanel from './components/TestVectorPanel.jsx';
import { validateHexInput, validateTextInput, validateKey } from './utils/validators.js';
import { hexToBytes, textToBytes } from './utils/byteUtils.js';
import { buildEncryptionTrace, buildDecryptionTrace, exportTraceJSON } from './aes/traceBuilder.js';

export default function App() {
  const [mode, setMode] = useState('encrypt');
  const [inputFormat, setInputFormat] = useState('hex');
  const [inputValue, setInputValue] = useState('');
  const [keyValue, setKeyValue] = useState('');
  const [inputError, setInputError] = useState('');
  const [keyError, setKeyError] = useState('');
  const [paddingInfo, setPaddingInfo] = useState('');
  const [traceData, setTraceData] = useState(null);

  const handleRun = () => {
    // Reset errors
    setInputError('');
    setKeyError('');
    setPaddingInfo('');

    // Validate key
    const keyResult = validateKey(keyValue);
    if (!keyResult.valid) {
      setKeyError(keyResult.error);
      return;
    }

    let inputBytes;

    if (mode === 'encrypt') {
      if (inputFormat === 'text') {
        const textResult = validateTextInput(inputValue);
        if (!textResult.valid) {
          setInputError(textResult.error);
          return;
        }
        inputBytes = textResult.paddedBytes;
        if (textResult.paddingInfo) {
          setPaddingInfo(textResult.paddingInfo);
        }
      } else {
        const hexResult = validateHexInput(inputValue, 32);
        if (!hexResult.valid) {
          setInputError(hexResult.error);
          return;
        }
        inputBytes = hexToBytes(hexResult.normalized);
      }
    } else {
      // Decrypt: always hex
      const hexResult = validateHexInput(inputValue, 32);
      if (!hexResult.valid) {
        setInputError(hexResult.error);
        return;
      }
      inputBytes = hexToBytes(hexResult.normalized);
    }

    const keyBytes = hexToBytes(keyResult.normalized);

    try {
      const trace = mode === 'encrypt'
        ? buildEncryptionTrace(inputBytes, keyBytes)
        : buildDecryptionTrace(inputBytes, keyBytes);
      setTraceData(trace);
    } catch (err) {
      setInputError('Terjadi kesalahan saat memproses AES: ' + err.message);
    }
  };

  const handleReset = () => {
    setInputValue('');
    setKeyValue('');
    setInputError('');
    setKeyError('');
    setPaddingInfo('');
    setTraceData(null);
  };

  const handleExportJSON = () => {
    if (traceData) {
      exportTraceJSON(traceData);
    }
  };

  return (
    <>
      <Header />
      <main className="container app-layout">
        <div className="app-layout__grid">
          <InputPanel
            mode={mode}
            setMode={(m) => { setMode(m); setTraceData(null); setInputError(''); }}
            inputFormat={inputFormat}
            setInputFormat={(f) => { setInputFormat(f); setInputError(''); setPaddingInfo(''); }}
            inputValue={inputValue}
            setInputValue={setInputValue}
            keyValue={keyValue}
            setKeyValue={setKeyValue}
            inputError={inputError}
            keyError={keyError}
            paddingInfo={paddingInfo}
            onRun={handleRun}
            onReset={handleReset}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <OutputPanel traceData={traceData} onExportJSON={handleExportJSON} />
            <TestVectorPanel />
          </div>
        </div>

        <SummaryPanel />
        <AlgorithmNotes />

        {traceData && (
          <>
            <KeyExpansionPanel keyExpansion={traceData.keyExpansion} />
            <RoundTracePanel traceData={traceData} />
          </>
        )}
      </main>

      <footer className="footer">
        <div className="container">
          Rijndael Trace Lab &mdash; Simulasi AES-128 untuk pembelajaran kriptografi.
          Implementasi manual tanpa library kriptografi eksternal.
        </div>
      </footer>
    </>
  );
}
