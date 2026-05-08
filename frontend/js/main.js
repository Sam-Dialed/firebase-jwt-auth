import { loginUser, signupUser } from './api.js'
import { validateField } from './validator.js'
import { switchTab, showToast, setButtonLoading } from './ui.js'

// ── Tab switching ──────────────────────────────────────────
document.getElementById('tab-login').addEventListener('click', () => switchTab('login'))
document.getElementById('tab-signup').addEventListener('click', () => switchTab('signup'))

// ── Live validation ────────────────────────────────────────
document.getElementById('login-email').addEventListener('input', (e) => validateField(e.target, 'email'))
document.getElementById('login-password').addEventListener('input', (e) => validateField(e.target, 'password'))

document.getElementById('signup-name').addEventListener('input', (e) => validateField(e.target, 'name'))
document.getElementById('signup-email').addEventListener('input', (e) => validateField(e.target, 'email'))
document.getElementById('signup-password').addEventListener('input', (e) => validateField(e.target, 'password'))
document.getElementById('signup-gender').addEventListener('change', (e) => validateField(e.target, 'gender'))

// ── Login ──────────────────────────────────────────────────
document.getElementById('login-btn').addEventListener('click', async () => {
    const email = document.getElementById('login-email')
    const password = document.getElementById('login-password')
    const btn = document.getElementById('login-btn')

    const valid = [
        validateField(email, 'email'),
        validateField(password, 'password')
    ].every(Boolean)

    if (!valid) return

    setButtonLoading(btn, true, 'Login')

    try {
        const { ok, data } = await loginUser(email.value.trim(), password.value)
        if (ok) {
            localStorage.setItem('token', data.token)
            showToast('login-toast', '✓ Login successful', 'success')
        } else {
            showToast('login-toast', data.error || 'Invalid credentials', 'error')
        }
    } catch {
        showToast('login-toast', 'Cannot reach server', 'error')
    }

    setButtonLoading(btn, false, 'Login')
})

// ── Signup ─────────────────────────────────────────────────
document.getElementById('signup-btn').addEventListener('click', async () => {
    const name = document.getElementById('signup-name')
    const email = document.getElementById('signup-email')
    const password = document.getElementById('signup-password')
    const gender = document.getElementById('signup-gender')
    const btn = document.getElementById('signup-btn')

    const valid = [
        validateField(name, 'name'),
        validateField(email, 'email'),
        validateField(password, 'password'),
        validateField(gender, 'gender')
    ].every(Boolean)

    if (!valid) return

    setButtonLoading(btn, true, 'Create Account')

    try {
        const { ok, data } = await signupUser(
            name.value.trim(),
            email.value.trim(),
            password.value,
            gender.value
        )
        if (ok) {
            localStorage.setItem('token', data.token)
            showToast('signup-toast', '✓ Account created successfully', 'success')
        } else {
            showToast('signup-toast', data.error || 'Something went wrong', 'error')
        }
    } catch {
        showToast('signup-toast', 'Cannot reach server', 'error')
    }

    setButtonLoading(btn, false, 'Create Account')
})
