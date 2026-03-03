import "./App.css";

function App() {
  return (
    <div className="outer">

      {/* HEADER */}
      <div className="header">
        <div className="header-side"></div>

        <div className="name-box">
          <div className="name">Alexie</div>
          <div className="name">Sunga</div>
        </div>

        <div className="header-side"></div>
      </div>

      {/* MAIN CONTENT */}
      <div className="content">
        <div className="left"></div>

        <div className="right">
          <div className="right-top"></div>
          <div className="right-bottom"></div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <div className="footer-side"></div>

        <div className="footer-center">
          <div className="subject">C-PCIT9</div>
          <div className="subject">IT3B</div>
        </div>

        <div className="footer-side"></div>
      </div>

    </div>
  );
}

export default App;