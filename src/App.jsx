import './App.css';

// Datos 
const cartas = [
  { id: 1, nombre: "Dragón", tipo: "Fuego",  poder: 95, emoji: "🐉" },
  { id: 2, nombre: "Mago",   tipo: "Magia",  poder: 70, emoji: "🧙" },
  { id: 3, nombre: "Gato",   tipo: "Normal", poder: 30, emoji: "🐱" },
  { id: 4, nombre: "Golem",  tipo: "Tierra", poder: 88, emoji: "🗿" },
  { id: 5, nombre: "Sirena", tipo: "Agua",   poder: 60, emoji: "🧜" },
  { id: 6, nombre: "Fénix",  tipo: "Fuego",  poder: 99, emoji: "🔥" },
];

// Componente Carta 
function Carta({ nombre, tipo, poder, emoji }) {
  return (
    <div className="tarjeta-personaje">
      <h3>{emoji} {nombre}</h3>
      <p>Tipo: {tipo}</p>
      <p>Poder: {poder}</p>
      
      {poder > 80 && <p className="etiqueta-legendaria">⚡ LEGENDARIA</p>}
      
      <button className="boton-carta" onClick={() => alert("Elegiste: " + nombre)}>
        Ver carta
      </button>
    </div>
  );
}

function App() {
  return (
    <div>
      {/* Agregamos el className aquí */}
      <h1 className="titulo-galeria">🃏 Mi Galería de Cartas</h1>
      
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {cartas.map((c) => (
          <Carta 
            key={c.id} 
            nombre={c.nombre}
            tipo={c.tipo}
            poder={c.poder}
            emoji={c.emoji}
          />
        ))}
      </div>
    </div>
  );
}

export default App;