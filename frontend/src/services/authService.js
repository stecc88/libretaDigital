// Placeholder de servicio de autenticación para conectar con backend propio
// Aquí centralizamos fetch/axios cuando tengas API

export async function loginWithEmail({ email, password }) {
  // TODO: Reemplazar con llamada real
  await new Promise((r) => setTimeout(r, 500))
  return { ok: true }
}

export async function registerWithEmail({ name, username, email, password, phone, dateOfBirth, country, gender, photoName, termsAccepted }) {
  // TODO: Reemplazar con llamada real
  // Aquí podrías construir FormData si necesitas subir la foto
  // const form = new FormData();
  // form.append('name', name)
  // ...
  await new Promise((r) => setTimeout(r, 500))
  return { ok: true }
}

export function loginWithGoogle() {
  // TODO: Redirigir a tu backend OAuth cuando exista
  // window.location.href = 'http://localhost:3000/auth/google'
  // Placeholder silencioso para demo
  return { ok: true }
}