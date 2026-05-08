const API = 'http://localhost:5000/auth'

export async function loginUser(email, password) {
    const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
    const data = await res.json()
    return { ok: res.ok, data }
}

export async function signupUser(name, email, password, gender) {
    const res = await fetch(`${API}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, gender })
    })
    const data = await res.json()
    return { ok: res.ok, data }
}
