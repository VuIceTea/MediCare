import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Link,
} from 'react-router-dom'

import AdminLayout from '../layouts/admin/AdminLayout'
import DashboardPage from '../pages/dashboard/DashboardPage'
import LoginPage from '../pages/auth/LoginPage'

function PlaceholderPage({ title }: { title: string }) {
    return (
        <h1 className="text-2xl font-bold text-slate-800">
            {title}
        </h1>
    )
}

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage />} />

                <Route element={<AdminLayout />}>
                    <Route
                        index
                        element={<Navigate to="/dashboard" replace />}
                    />

                    <Route
                        path="/dashboard"
                        element={<DashboardPage />}
                    />

                    <Route
                        path="/doctors"
                        element={<PlaceholderPage title="Quản lý bác sĩ" />}
                    />

                    <Route
                        path="/patients"
                        element={<PlaceholderPage title="Quản lý bệnh nhân" />}
                    />

                    <Route
                        path="/specialties"
                        element={<PlaceholderPage title="Quản lý chuyên khoa" />}
                    />

                    <Route
                        path="/appointments"
                        element={<PlaceholderPage title="Quản lý lịch hẹn" />}
                    />

                    <Route
                        path="/schedules"
                        element={<PlaceholderPage title="Quản lý lịch làm việc" />}
                    />

                    <Route
                        path="/settings"
                        element={<PlaceholderPage title="Cài đặt hệ thống" />}
                    />
                </Route>

                <Route
                    path="*"
                    element={
                        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
                            <h1 className="text-5xl font-bold">404</h1>
                            <p>Không tìm thấy trang</p>
                            <Link to="/dashboard" className="text-teal-600">
                                Quay về Dashboard
                            </Link>
                        </div>
                    }
                />
            </Routes>
        </BrowserRouter>
    )
}