function Buscador({ valor, onChange, onSubmit, children }) {
  return (
    <div>
      <form onSubmit={onSubmit} style={{ textAlign: "center", marginBottom: "20px" }}>
        <label style={{ display: "block", marginBottom: "10px", fontSize: "16px", fontWeight: "bold", fontFamily: "Arial, sans-serif" }}>Busque su producto</label>
        <input type="search" value={valor} onChange={onChange}
          placeholder="Ingrese el nombre del producto"
          style={{ width: "300px", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />
        {children}
      </form>
    </div>
  )
}
export default Buscador