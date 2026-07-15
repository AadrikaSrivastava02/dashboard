import { useState, useEffect } from 'react'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { auth } from '../firebase'
import { useAuth } from '../context/AuthContext'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isRegister, setIsRegister] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const { user, loading: authLoading } = useAuth()

    useEffect(() => {
        if (!authLoading && user) {
            navigate('/')
        }
    }, [user, authLoading, navigate])

    async function handleSubmit() {
        if (!email || !password) return
        setLoading(true)
        setError('')

        try {
            if (isRegister) {
                await createUserWithEmailAndPassword(auth, email, password)
            } else {
                await signInWithEmailAndPassword(auth, email, password)
            }
            navigate('/')
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="bg-white rounded-xl border border-gray-200 p-8 w-full max-w-md flex flex-col gap-5">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        {isRegister ? 'Create account' : 'Welcome back'}
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        {isRegister ? 'Register to access the dashboard' : 'Login to access the dashboard'}
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
                        {error}
                    </div>
                )}

                <div className="flex flex-col gap-3">
                    <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">
                            Email address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black outline-none focus:border-blue-400"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Min 6 characters"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black outline-none focus:border-blue-400"
                        />
                    </div>
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
                >
                    {loading ? 'Please wait...' : isRegister ? 'Create account' : 'Login'}
                </button>

                <p className="text-sm text-center text-gray-500">
                    {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <button
                        onClick={() => {
                            setIsRegister(!isRegister)
                            setError('')
                        }}
                        className="text-blue-500 font-medium hover:underline"
                    >
                        {isRegister ? 'Login' : 'Register'}
                    </button>
                </p>

            </div>
        </div>
    )
}

export default Login