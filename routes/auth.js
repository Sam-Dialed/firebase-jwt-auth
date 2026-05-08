const fetch = require('node-fetch')
const express = require('express')
const router = express.Router()
const admin = require('firebase-admin')
const jwt = require('jsonwebtoken')
const verifyToken = require('../middleware/verifyToken')

const serviceAccount = require('../serviceAccountKey.json')

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
})

router.post('/signup', async (req, res) => {
    const { name, email, password, gender } = req.body

    if (!name || !email || !password || !gender) {
        return res.status(400).json({ error: 'All fields are required' })
    }

    try {
        const userRecord = await admin.auth().createUser({
            email,
            password,
            displayName: name
        })

        await admin.auth().setCustomUserClaims(userRecord.uid, { gender })

        const token = jwt.sign(
            { uid: userRecord.uid, name, email, gender },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.status(201).json({ message: 'User created successfully', token })

    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})




router.post('/login', async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' })
    }

    try {
        const firebaseRes = await fetch(
            `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.FIREBASE_API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, returnSecureToken: true })
            }
        )

        const firebaseData = await firebaseRes.json()

        if (!firebaseRes.ok) {
            return res.status(401).json({ error: 'Invalid credentials' })
        }

        const token = jwt.sign(
            { uid: firebaseData.localId, name: firebaseData.displayName, email: firebaseData.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.status(200).json({ message: 'Login successful', token })

    } catch (error) {
        res.status(401).json({ error: 'Invalid credentials' })
    }
})

router.get('/me', verifyToken, async (req, res) => {
    res.status(200).json({ message: 'You are authenticated!', user: req.user })
})



module.exports = router