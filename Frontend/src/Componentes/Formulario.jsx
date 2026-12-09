function Formulario({ titulo, campos, valores, onChange, onSubmit, children }) {
  return (
    <div style={{
      width: "350px", margin: "50px auto", padding: "25px",
      backgroundColor: "#f5f5f5", fontFamily: "Arial, sans-serif",
      borderRadius: "12px", boxShadow: "0px 2px 10px rgba(0,0,0,0.15)"
    }}>
      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h1>{titulo}</h1>
        {campos.map(({ name, label }) => (
          <div key={name} style={{ display: 'flex', flexDirection: 'column', marginBottom: '10px', fontWeight: 'bold', color: '#3d5337' }}>
            <label htmlFor={name}>{label}</label>
            <input
              id={name}
              name={name}
              type={name === 'contraseña' ? 'password' : name === 'email' ? 'email' : 'text'}
              value={valores[name]}
              onChange={onChange}
              placeholder={`Ingrese su ${label.toLowerCase()}`}
            />
          </div>
        ))}
        {children}
      </form>
    </div>
  )
}
export default Formulario