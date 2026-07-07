export default function Header() {
  return (
    <header className="header">
      <div className="container header__content">
        <h1 className="header__title">Rijndael Trace Lab</h1>
        <p className="header__subtitle">Visual AES-128 State Matrix Simulator</p>
        <div className="header__badges">
          <span className="header__badge">AES-128</span>
          <span className="header__badge">ECB</span>
          <span className="header__badge">Single Block</span>
          <span className="header__badge">Educational Trace</span>
        </div>
      </div>
    </header>
  );
}
