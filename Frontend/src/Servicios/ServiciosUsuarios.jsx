
const API_URL = 'http://localhost:3000/api'

export async function registrarUsuario(datos) {
  const respuesta = await fetch(`${API_URL}/usuarios/registrar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })
  
  const data = await respuesta.json()
  if (!respuesta.ok) throw new Error(data.error || 'Error al registrar')
  return data
}

export async function iniciarSesion(datos) {
  const respuesta = await fetch(`${API_URL}/usuarios/iniciar-sesion`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })

  const data =  await respuesta.json()
  if (!respuesta.ok) throw new Error(data.error || 'Error al iniciar sesion')
  return data
}
