export function switchTab(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'))
    document.querySelectorAll('.form').forEach(f => f.classList.remove('active'))
    document.getElementById(`tab-${tab}`).classList.add('active')
    document.getElementById(`${tab}-form`).classList.add('active')
}

export function showToast(id, message, type) {
    const el = document.getElementById(id)
    el.textContent = message
    el.className = `toast ${type}`
}

export function setButtonLoading(btn, loading, defaultText) {
    btn.disabled = loading
    btn.textContent = loading ? 'Please wait...' : defaultText
}
