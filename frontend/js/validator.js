export const rules = {
    email: (value) => {
        if (!value) return 'Email is required'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email'
        return null
    },
    password: (value) => {
        if (!value) return 'Password is required'
        if (value.length < 6) return 'Min. 6 characters'
        return null
    },
    name: (value) => {
        if (!value.trim()) return 'Name is required'
        if (value.trim().length < 2) return 'Name too short'
        return null
    },
    gender: (value) => {
        if (!value) return 'Please select a gender'
        return null
    }
}

export function validateField(input, type) {
    const errorEl = document.getElementById(`${input.id}-error`)
    const error = rules[type](input.value)

    errorEl.textContent = error || ''
    input.classList.toggle('error', !!error)
    input.classList.toggle('valid', !error && input.value !== '')

    return !error
}
