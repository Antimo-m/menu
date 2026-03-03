import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from "react";

const menuOptions = [
  { piatto: "Trofie al Pesto", dessert: "La tua patong" },
  { piatto: "Trofie zucchine e gamberetti", dessert: "La tua patong" },
  { piatto: "Tagliatelle funghi e salsiccia", dessert: "La tua patong" },
  { piatto: "Spaghetti e pomodorini", dessert: "La tua patong" },
  { piatto: "Insalata e hamburger", dessert: "La tua seconda patong" }
];

const cardColors = [
  "#6c5ce7", "#00b894", "#fd79a8", "#e17055", "#0984e3"
];

function MenuCena() {
  const [userName, setUserName] = useState("");
  const [showWelcome, setShowWelcome] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [selected, setSelected] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);

  // Determina genere semplice
  const getGreeting = (name) => {
    if (!name) return "Benvenuto/a";
    const lastChar = name.trim().slice(-1).toLowerCase();
    return lastChar === "a" ? "Benvenuta" : "Benvenuto";
  };

  // Messaggio di benvenuto per 4 secondi
  useEffect(() => {
    if (showWelcome) {
      const timer = setTimeout(() => {
        setShowWelcome(false);
        setMenuVisible(true);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showWelcome]);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (userName.trim() !== "") setShowWelcome(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(135deg, #1a1a1a, #333333)",
        paddingTop: "50px",
        color: "#fff"
      }}
      className="d-flex justify-content-center align-items-start"
    >
      <div className="container text-center">

        {/* --- Form input nome --- */}
        {!showWelcome && !menuVisible && (
          <form
            onSubmit={handleNameSubmit}
            className="p-5 bg-white rounded shadow"
            style={{ maxWidth: "400px", margin: "0 auto", color: "#000" }}
          >
            <h2 className="mb-4">Benvenuto! 🎉</h2>
            <p>Inserisci il tuo nome per iniziare:</p>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Il tuo nome"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary w-100">Vai!</button>
          </form>
        )}

        {/* --- Messaggio di benvenuto con descrizione completa --- */}
        {showWelcome && (
          <div
            className="p-5 bg-white rounded shadow"
            style={{ maxWidth: "500px", margin: "0 auto", color: "#000" }}
          >
            <h2 className="display-6 mb-3">
              {getGreeting(userName)}, {userName}! 🎉
            </h2>
            <p className="lead">
              Benvenuto/a nella sezione Menu (la mia preferita)! <br />
              Scegli cosa mangiare stasera a cena e lasciati ispirare dai piatti.
            </p>
          </div>
        )}

        {/* --- Menu Cena --- */}
        {menuVisible && (
          <>
            <div
              className="p-4 rounded mb-5 shadow"
              style={{
                border: "3px solid #fdcb6e",
                backgroundColor: "#3d3d3d",
                color: "white"
              }}
            >
              <h1 className="display-4 fw-bold mb-2">🍽️ Menu Cena</h1>
              <p className="lead">Scegli il tuo piatto per la serata</p>
            </div>

            <div className="row justify-content-center g-4">
              {menuOptions.map((option, index) => {
                const isActive = selected === index;
                const isHovered = hoverIndex === index;
                return (
                  <div key={index} className="col-md-4 col-lg-3">
                    <div
                      className="card h-100 text-center shadow-sm"
                      style={{
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        transform: isHovered || isActive ? "scale(1.05)" : "scale(1)",
                        backgroundColor: isHovered || isActive ? cardColors[index] : "#fff",
                        color: isHovered || isActive ? "#fff" : "#000"
                      }}
                      onMouseEnter={() => setHoverIndex(index)}
                      onMouseLeave={() => setHoverIndex(null)}
                      onClick={() => setSelected(index)}
                    >
                      <div
                        className="card-header fw-bold"
                        style={{ backgroundColor: cardColors[index], color: "#fff" }}
                      >
                        Option {index + 1}
                      </div>
                      <div className="card-body">
                        <h5
                          className="card-title mb-3"
                          style={{
                            transition: "all 0.3s ease",
                            transform: isHovered || isActive ? "scale(1.1)" : "scale(1)"
                          }}
                        >
                          {option.piatto}
                        </h5>
                        <p className="mb-3">Dessert: {option.dessert}</p>
                        <button
                          className={`btn w-100 ${isActive ? "btn-success" : "btn-outline-light"}`}
                        >
                          {isActive ? "Scelta Confermata 😍" : "Seleziona"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {selected !== null && (
              <div className="row justify-content-center mt-5">
                <div className="col-md-6">
                  <div className="alert alert-success text-center shadow">
                    🎉 Ottima scelta, {userName}!<br />
                    Piatto: <strong>{menuOptions[selected].piatto}</strong><br />
                    Dessert: <strong>{menuOptions[selected].dessert}</strong>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default MenuCena;