import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { ShieldCheck, Search, Filter } from 'lucide-react';

export const AuditLogsViewer: React.FC = () => {
  const { auditLogs } = useBCOS();
  const [search, setSearch] = useState('');

  const filteredLogs = auditLogs.filter(
    (l) =>
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.actorName.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      {/* Header */}
      <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Audit Stream</h2>
            <p className="text-xs text-[#8C847C]">
              Action history & system activity trail
            </p>
          </div>
        </div>

        <span className="text-xs font-mono text-[#4A5D4E] font-bold">{auditLogs.length} Events Logged</span>
      </div>

      {/* Search */}
      <div className="bg-white border border-[#E8E2DD] p-3.5 rounded-2xl shadow-sm">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-[#8C847C]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search audit trail by action, actor, or detail..."
            className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-10 pr-4 py-2 text-xs text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
          />
        </div>
      </div>

      {/* Log Table */}
      <div className="bg-white border border-[#E8E2DD] rounded-2xl shadow-sm overflow-hidden">
        <div className="divide-y divide-[#E8E2DD] font-mono text-xs">
          {filteredLogs.map((log) => (
            <div key={log.id} className="p-4 hover:bg-[#F5F2F0] transition-colors flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[#4A5D4E] font-bold uppercase">{log.action}</span>
                  <span className="text-[#8C847C]">•</span>
                  <span className="text-[#2C2A26] font-semibold">{log.actorName} ({log.actorRole})</span>
                </div>
                <p className="text-[#3C3833] font-sans text-xs">{log.details}</p>
              </div>

              <div className="text-right shrink-0 text-[11px]">
                <div className="text-[#8C847C]">{new Date(log.timestamp).toLocaleString()}</div>
                <div className="text-[#706860]">{log.ipAddress}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
