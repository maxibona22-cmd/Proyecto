function Lista ({ productos }) {
    return (
        <div>
            {productos.length === 0 ? (
                <p></p>
            ) : (
            productos.map(producto => (
                <div key={producto.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px", borderRadius: "5px" }}>
                    <h2 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "5px", color: "#294621" }}>{producto.nombre}</h2>
                    <p style={{ fontSize: "14px", color: "#555", fontFamily: "Arial, sans-serif" }}>{producto.descripcion}</p>
                    <p style={{ fontSize: "16px", fontWeight: "bold", color: "#2c5a1d" }}>Precio: ${producto.precio}</p>
                    <p style={{ fontSize: "14px", color: "#555", fontFamily: "Arial, sans-serif" }}>Stock: {producto.stock}</p>
                </div>
            )))}
        </div>
    )
}

export default Lista;