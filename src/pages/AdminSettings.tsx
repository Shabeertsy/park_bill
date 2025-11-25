import { Shield } from 'lucide-react';

export default function AdminSettings() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Settings</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Configure system-wide settings and preferences</p>
            </div>

            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-12 max-w-md mx-auto border border-gray-200 dark:border-slate-700">
                        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Shield className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                            Admin Settings
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">
                            This section is under development
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
