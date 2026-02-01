import { useState, useEffect } from 'react';
import { History, Search, RefreshCw, Monitor } from 'lucide-react';

interface AuditLog {
    _id: string;
    action: string;
    performed_by: string;
    role: string;
    details: any;
    timestamp: string;
    ip_address?: string;
}

const AuditLogTable = () => {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchLogs = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/audit');
            const data = await res.json();
            setLogs(data);
        } catch (error) {
            console.error("Failed to fetch audit logs", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchLogs();
    }, []);

    const filteredLogs = logs.filter(log =>
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        JSON.stringify(log.details).toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getActionColor = (action: string) => {
        if (action.includes('LOGIN')) return 'text-green-600 bg-green-50';
        if (action.includes('REJECT')) return 'text-red-600 bg-red-50';
        if (action.includes('APPROVE') || action.includes('VERIFY')) return 'text-blue-600 bg-blue-50';
        return 'text-slate-600 bg-slate-50';
    };

    const formatDetails = (details: any) => {
        try {
            if (typeof details === 'string') return details;
            // Common patterns
            if (details.email) return `User: ${details.email}`;
            if (details.status) return `Status matched to ${details.status}`;
            return JSON.stringify(details).substring(0, 50) + (JSON.stringify(details).length > 50 ? '...' : '');
        } catch (e) {
            return 'Invalid Data';
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                        <History className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">System Audit Logs</h2>
                        <p className="text-sm text-slate-500">Track all system activities, logins, and data modifications.</p>
                    </div>
                </div>
                <button
                    onClick={fetchLogs}
                    className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                    title="Refresh Logs"
                >
                    <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[600px]">
                {/* Toolbar */}
                <div className="p-4 border-b border-slate-100 flex gap-4 bg-slate-50/50">
                    <div className="relative flex-1 max-w-md">
                        <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search logs by action, role, or details..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-auto flex-1">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-slate-700 uppercase font-bold text-xs sticky top-0 z-10 shadow-sm">
                            <tr>
                                <th className="px-6 py-3">Timestamp</th>
                                <th className="px-6 py-3">Action</th>
                                <th className="px-6 py-3">Role</th>
                                <th className="px-6 py-3">Details</th>
                                <th className="px-6 py-3">IP / Device</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {isLoading && logs.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400">Loading audit trail...</td>
                                </tr>
                            ) : filteredLogs.length > 0 ? (
                                filteredLogs.map((log) => (
                                    <tr key={log._id} className="hover:bg-indigo-50/30 transition group">
                                        <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-mono text-xs">
                                            {new Date(log.timestamp).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-md text-xs font-bold ${getActionColor(log.action)}`}>
                                                {log.action}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 capitalize font-medium text-slate-700">
                                            {log.role}
                                        </td>
                                        <td className="px-6 py-4 text-slate-600 max-w-xs truncate" title={JSON.stringify(log.details, null, 2)}>
                                            {formatDetails(log.details)}
                                        </td>
                                        <td className="px-6 py-4 text-slate-400 text-xs font-mono flex items-center gap-2">
                                            <Monitor className="w-3 h-3" />
                                            {log.ip_address || 'Unknown'}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">No logs found matching criteria.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="p-3 border-t border-slate-100 bg-slate-50 text-xs text-slate-400 text-right">
                    Showing last {filteredLogs.length} events
                </div>
            </div>
        </div>
    );
};

export default AuditLogTable;
