function Boton({ texto, tipo, onClick }) {
  return (
    <button
      type={tipo}
      onClick={onClick}
      style={{ padding: "10px 20px", margin: "10px", borderRadius: "5px", border: "none", backgroundColor: "#4CAF50", color: "white", cursor: "pointer" }}
    >
      {texto}
    </button>
  )
}
export default Boton