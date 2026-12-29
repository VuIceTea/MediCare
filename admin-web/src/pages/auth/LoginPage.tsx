import { Link } from 'react-router-dom'

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                <h1 className="text-3xl font-bold text-teal-600">
                    MediCare
                </h1>

                <p className="mt-2 text-slate-500">
                    Admin Login
                </p>

                <Link
                    to="/dashboard"
                    className="mt-6 block rounded-lg bg-teal-600 px-4 py-3 text-center text-white"
                >
                    Vào Dashboard (Demo)
                </Link>
            </div>
        </div>
    )
}