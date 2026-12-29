import { NavLink, Outlet } from 'react-router-dom'
import {
    LayoutDashboard,
    Stethoscope,
    Users,
    CalendarDays,
    ClipboardList,
    Settings,
    HeartPulse,
} from 'lucide-react'

const menuItems = [
    {
        label: 'Tổng quan',
        path: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        label: 'Bác sĩ',
        path: '/doctors',
        icon: Stethoscope,
    },
    {
        label: 'Bệnh nhân',
        path: '/patients',
        icon: Users,
    },
    {
        label: 'Chuyên khoa',
        path: '/specialties',
        icon: ClipboardList,
    },
    {
        label: 'Lịch hẹn',
        path: '/appointments',
        icon: CalendarDays,
    },
    {
        label: 'Lịch làm việc',
        path: '/schedules',
        icon: CalendarDays,
    },
    {
        label: 'Cài đặt',
        path: '/settings',
        icon: Settings,
    },
]

export default function AdminLayout() {
    return (
        <div className="flex min-h-screen bg-slate-100">
            <aside className="w-64 shrink-0 border-r border-slate-200 bg-white">
                <div className="flex h-20 items-center gap-3 px-6">
                    <HeartPulse className="text-teal-600" size={30} />

                    <span className="text-2xl font-bold text-teal-600">
                        MediCare
                    </span>
                </div>

                <nav className="space-y-2 px-4">
                    {menuItems.map((item) => {
                        const Icon = item.icon

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${isActive
                                        ? 'bg-teal-50 font-medium text-teal-600'
                                        : 'text-slate-600 hover:bg-slate-100'
                                    }`
                                }
                            >
                                <Icon size={20} />
                                {item.label}
                            </NavLink>
                        )
                    })}
                </nav>
            </aside>

            <div className="min-w-0 flex-1">
                <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
                    <span className="font-semibold text-slate-700">
                        Healthcare Administration
                    </span>

                    <span className="text-slate-600">
                        Administrator
                    </span>
                </header>

                <main className="p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}