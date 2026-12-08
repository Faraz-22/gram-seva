'use client';

/**
 * AdminDashboard — State / District Admin control panel.
 *
 * Tabs:
 * 1. All Complaints (filter by area type, sector, status, district)
 * 2. Analytics (resolution rate, sector distribution, rural vs urban split)
 * 3. Routing Config (live admin-editable routing table)
 * 4. Officer Directory (per-state directory with "verified" / "to be verified" badges)
 * 5. LGD Data Manager (Bihar rural & urban LGD codes browser)
 */

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useComplaints } from '@/context/ComplaintsContext';
import { sectors } from '@/data/sectors';
import { BIHAR_DISTRICTS } from '@/data/biharHierarchy';
import { SUPPORTED_STATES, type RoutingRule, type OfficerRole } from '@/data/routingData';
import {
  BarChart3,
  ListFilter,
  GitBranch,
  Users,
  Database,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';

type AdminTab = 'complaints' | 'analytics' | 'routing' | 'officers' | 'lgd';

export default function AdminDashboard() {
  const { locale } = useLanguage();
  const {
    complaints,
    routingRules,
    officers,
    upsertRoutingRule,
    deleteRoutingRule,
    upsertOfficer,
    deleteOfficer,
    escalateComplaint,
    resetDemoData,
  } = useComplaints();

  const [tab, setTab] = useState<AdminTab>('complaints');

  // Filter states for All Complaints
  const [filterArea, setFilterArea] = useState<'all' | 'rural' | 'urban'>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // New / Edit Routing Rule state
  const [newRuleSector, setNewRuleSector] = useState('water');
  const [newRuleArea, setNewRuleArea] = useState<'rural' | 'urban' | 'both'>('rural');
  const [newRulePrimaryEn, setNewRulePrimaryEn] = useState('');
  const [newRulePrimaryHi, setNewRulePrimaryHi] = useState('');
  const [newRuleSla, setNewRuleSla] = useState(3);

  // Officer Directory state
  const [stateFilter, setStateFilter] = useState('BR');
  const [newOffRoleEn, setNewOffRoleEn] = useState('');
  const [newOffName, setNewOffName] = useState('');
  const [newOffDept, setNewOffDept] = useState('');

  // Analytics metrics
  const totalCount = complaints.length;
  const resolvedCount = complaints.filter((c) => c.status === 'resolved').length;
  const escalatedCount = complaints.filter((c) => c.status === 'escalated').length;
  const ruralCount = complaints.filter((c) => c.location.areaType === 'rural').length;
  const urbanCount = totalCount - ruralCount;
  const resolutionRate = totalCount ? Math.round((resolvedCount / totalCount) * 100) : 0;

  const filteredComplaints = complaints.filter((c) => {
    if (filterArea !== 'all' && c.location.areaType !== filterArea) return false;
    if (filterStatus !== 'all' && c.status !== filterStatus) return false;
    return true;
  });

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRulePrimaryEn.trim()) return;
    const rule: RoutingRule = {
      id: `rule-custom-${Date.now()}`,
      sectorId: newRuleSector,
      subIssueId: '*',
      areaType: newRuleArea,
      primaryRole: {
        en: newRulePrimaryEn.trim(),
        hi: newRulePrimaryHi.trim() || newRulePrimaryEn.trim(),
      },
      secondaryRole: {
        en: 'District Grievance Cell (DM/DDC)',
        hi: 'जिला लोक शिकायत कोषांग',
      },
      escalationChain: routingRules[0]?.escalationChain || [],
      slaDays: Number(newRuleSla) || 3,
    };
    upsertRoutingRule(rule);
    setNewRulePrimaryEn('');
    setNewRulePrimaryHi('');
  };

  const handleAddOfficer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOffRoleEn.trim() || !newOffName.trim()) return;
    const officer: OfficerRole = {
      id: `off-custom-${Date.now()}`,
      stateCode: stateFilter,
      roleTitle: { en: newOffRoleEn.trim(), hi: newOffRoleEn.trim() },
      tier: 'block_ulb',
      areaType: 'both',
      officerName: newOffName.trim(),
      department: newOffDept.trim() || 'State Department',
      contactMasked: '+91 9431X-XXXXX',
      verificationStatus: 'to be verified',
    };
    upsertOfficer(officer);
    setNewOffRoleEn('');
    setNewOffName('');
    setNewOffDept('');
  };

  const TABS: { id: AdminTab; label: { en: string; hi: string }; icon: React.ReactNode }[] = [
    { id: 'complaints', label: { en: 'All Complaints', hi: 'सभी शिकायतें' }, icon: <ListFilter className="h-4 w-4" /> },
    { id: 'analytics', label: { en: 'Analytics', hi: 'विश्लेषण' }, icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'routing', label: { en: 'Routing Table', hi: 'रूटिंग नियम' }, icon: <GitBranch className="h-4 w-4" /> },
    { id: 'officers', label: { en: 'Officer Directory', hi: 'अधिकारी निर्देशिका' }, icon: <Users className="h-4 w-4" /> },
    { id: 'lgd', label: { en: 'LGD Data', hi: 'LGD डेटा' }, icon: <Database className="h-4 w-4" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Tab navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 bg-earth-100 p-1 rounded-lg">
          {TABS.map((tItem) => (
            <button
              key={tItem.id}
              type="button"
              onClick={() => setTab(tItem.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                tab === tItem.id
                  ? 'bg-white text-navy-700 shadow-sm'
                  : 'text-earth-600 hover:text-earth-900'
              }`}
            >
              {tItem.icon}
              {tItem.label[locale]}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-earth-300 text-xs font-semibold text-earth-600 hover:bg-earth-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
      </div>

      {/* ── TAB 1: All Complaints ─────────────────────── */}
      {tab === 'complaints' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3 bg-white p-4 rounded-lg border border-earth-200">
            <select
              value={filterArea}
              onChange={(e) => setFilterArea(e.target.value as 'all' | 'rural' | 'urban')}
              className="px-3 py-2 border border-earth-300 rounded text-sm bg-white"
            >
              <option value="all">All Areas (Rural + Urban)</option>
              <option value="rural">Gram Panchayat (Rural)</option>
              <option value="urban">Nagar Nikay (Urban)</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-earth-300 rounded text-sm bg-white"
            >
              <option value="all">All Statuses</option>
              <option value="assigned">Assigned</option>
              <option value="in_progress">In Progress</option>
              <option value="escalated">Escalated</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          <div className="overflow-x-auto card bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-earth-100 text-earth-700 border-b border-earth-200">
                  <th className="p-3 font-semibold">ID</th>
                  <th className="p-3 font-semibold">Issue & Sector</th>
                  <th className="p-3 font-semibold">Location (LGD)</th>
                  <th className="p-3 font-semibold">Assigned Role</th>
                  <th className="p-3 font-semibold">Status</th>
                  <th className="p-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-earth-200">
                {filteredComplaints.map((c) => {
                  const sec = sectors.find((s) => s.id === c.sectorId);
                  return (
                    <tr key={c.id} className="hover:bg-earth-50">
                      <td className="p-3 font-mono font-bold text-navy-700 whitespace-nowrap">
                        {c.id}
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-earth-800">{c.title}</div>
                        <div className="text-xs text-earth-500">{sec?.name[locale]}</div>
                      </td>
                      <td className="p-3 text-xs">
                        <span className="font-semibold uppercase text-leaf-700">
                          {c.location.areaType}
                        </span>{' '}
                        • {c.location.districtName[locale]}
                        <div className="text-earth-500">{c.location.gpOrWardName[locale]}</div>
                      </td>
                      <td className="p-3 text-xs font-medium text-earth-700">
                        {c.assignedRole[locale]}
                      </td>
                      <td className="p-3">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-earth-100 text-earth-700">
                          {c.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="p-3">
                        {c.status !== 'resolved' && (
                          <button
                            type="button"
                            onClick={() =>
                              escalateComplaint(c.id, 'Escalated by Admin monitor.', 'State Admin')
                            }
                            className="px-2.5 py-1 rounded bg-saffron-50 text-saffron-700 border border-saffron-200 text-xs font-semibold hover:bg-saffron-100"
                          >
                            Escalate
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── TAB 2: Analytics ──────────────────────────── */}
      {tab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card p-5 bg-white">
              <span className="text-xs text-earth-500 font-semibold">Total Complaints</span>
              <div className="text-3xl font-extrabold text-navy-700 mt-1">{totalCount}</div>
            </div>
            <div className="card p-5 bg-white">
              <span className="text-xs text-earth-500 font-semibold">Resolution Rate</span>
              <div className="text-3xl font-extrabold text-leaf-600 mt-1">{resolutionRate}%</div>
            </div>
            <div className="card p-5 bg-white">
              <span className="text-xs text-earth-500 font-semibold">Escalated Cases</span>
              <div className="text-3xl font-extrabold text-saffron-600 mt-1">{escalatedCount}</div>
            </div>
            <div className="card p-5 bg-white">
              <span className="text-xs text-earth-500 font-semibold">Rural / Urban Split</span>
              <div className="text-2xl font-extrabold text-earth-800 mt-1">
                {ruralCount} / {urbanCount}
              </div>
            </div>
          </div>

          <div className="card p-6 bg-white space-y-4">
            <h3 className="text-base font-bold text-earth-800">Complaints by Sector</h3>
            <div className="space-y-3">
              {sectors
                .map((sec) => ({
                  sec,
                  count: complaints.filter((c) => c.sectorId === sec.id).length,
                }))
                .filter((x) => x.count > 0)
                .map(({ sec, count }) => (
                  <div key={sec.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-earth-700">
                      <span>{sec.name[locale]}</span>
                      <span>{count}</span>
                    </div>
                    <div className="w-full h-2.5 bg-earth-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-leaf-600 rounded-full"
                        style={{ width: `${Math.max(8, (count / Math.max(1, totalCount)) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 3: Admin-Editable Routing Table ───────── */}
      {tab === 'routing' && (
        <div className="space-y-6">
          <form onSubmit={handleAddRule} className="card p-5 bg-white space-y-4">
            <h3 className="text-base font-bold text-earth-800">
              {locale === 'hi' ? 'नया रूटिंग नियम जोड़ें' : 'Add Custom Routing Rule'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <select
                value={newRuleSector}
                onChange={(e) => setNewRuleSector(e.target.value)}
                className="p-2.5 border border-earth-300 rounded text-sm bg-white"
              >
                {sectors.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name[locale]}
                  </option>
                ))}
              </select>
              <select
                value={newRuleArea}
                onChange={(e) => setNewRuleArea(e.target.value as 'rural' | 'urban' | 'both')}
                className="p-2.5 border border-earth-300 rounded text-sm bg-white"
              >
                <option value="rural">Rural (Gram Panchayat)</option>
                <option value="urban">Urban (Nagar Nikay)</option>
                <option value="both">Both Rural & Urban</option>
              </select>
              <input
                type="text"
                placeholder="Primary Role (e.g. Ward Member & Mukhiya)"
                value={newRulePrimaryEn}
                onChange={(e) => setNewRulePrimaryEn(e.target.value)}
                className="p-2.5 border border-earth-300 rounded text-sm sm:col-span-2"
                required
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Hindi Role Name (optional)"
                value={newRulePrimaryHi}
                onChange={(e) => setNewRulePrimaryHi(e.target.value)}
                className="p-2.5 border border-earth-300 rounded text-sm flex-1 min-w-[200px]"
              />
              <label className="text-xs font-semibold text-earth-600 flex items-center gap-2">
                SLA Days:
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={newRuleSla}
                  onChange={(e) => setNewRuleSla(Number(e.target.value))}
                  className="w-16 p-2 border border-earth-300 rounded text-sm"
                />
              </label>
              <button type="submit" className="btn-secondary text-sm py-2 px-4">
                <Plus className="h-4 w-4" /> Add Rule
              </button>
            </div>
          </form>

          <div className="overflow-x-auto card bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-earth-100 text-earth-700 border-b border-earth-200">
                  <th className="p-3 font-semibold">Sector / Sub-issue</th>
                  <th className="p-3 font-semibold">Area Type</th>
                  <th className="p-3 font-semibold">Primary Assignee</th>
                  <th className="p-3 font-semibold">Escalation & SLA</th>
                  <th className="p-3 font-semibold">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-earth-200">
                {routingRules.map((rule) => {
                  const sec = sectors.find((s) => s.id === rule.sectorId);
                  return (
                    <tr key={rule.id} className="hover:bg-earth-50">
                      <td className="p-3">
                        <div className="font-semibold text-earth-800">{sec?.name[locale]}</div>
                        <div className="text-xs text-earth-500 font-mono">
                          subIssue: {rule.subIssueId}
                        </div>
                      </td>
                      <td className="p-3 uppercase text-xs font-bold text-navy-700">
                        {rule.areaType}
                      </td>
                      <td className="p-3 text-earth-800 font-medium">
                        {rule.primaryRole[locale]}
                      </td>
                      <td className="p-3 text-xs text-earth-600">
                        <div>{rule.secondaryRole[locale]}</div>
                        <div className="text-saffron-700 font-semibold">
                          Auto-escalate: {rule.slaDays} days
                        </div>
                      </td>
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => deleteRoutingRule(rule.id)}
                          className="p-1.5 text-earth-400 hover:text-danger-600"
                          aria-label="Delete rule"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── TAB 4: Per-State Officer Directory ────────── */}
      {tab === 'officers' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-amber-50 border border-amber-200 p-4 rounded-lg text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" />
              <span>
                Official government portal APIs are not publicly exposed. Officer contacts below are
                admin-managed and marked <strong>&quot;to be verified&quot;</strong> until
                officially authorized.
              </span>
            </div>
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="px-3 py-1.5 rounded border border-amber-300 bg-white font-semibold"
            >
              {SUPPORTED_STATES.map((st) => (
                <option key={st.code} value={st.code} disabled={!st.active}>
                  {st.name[locale]} ({st.code})
                </option>
              ))}
            </select>
          </div>

          <form onSubmit={handleAddOfficer} className="card p-5 bg-white grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Role Title (e.g. Programme Officer)"
              value={newOffRoleEn}
              onChange={(e) => setNewOffRoleEn(e.target.value)}
              className="p-2.5 border border-earth-300 rounded text-sm"
              required
            />
            <input
              type="text"
              placeholder="Office / Officer Name"
              value={newOffName}
              onChange={(e) => setNewOffName(e.target.value)}
              className="p-2.5 border border-earth-300 rounded text-sm"
              required
            />
            <input
              type="text"
              placeholder="Department"
              value={newOffDept}
              onChange={(e) => setNewOffDept(e.target.value)}
              className="p-2.5 border border-earth-300 rounded text-sm"
            />
            <button type="submit" className="btn-secondary text-sm py-2 px-4">
              <Plus className="h-4 w-4" /> Add Officer
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {officers
              .filter((o) => o.stateCode === stateFilter)
              .map((off) => (
                <div key={off.id} className="card p-4 bg-white flex justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-earth-800">
                        {off.roleTitle[locale]}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          off.verificationStatus === 'verified'
                            ? 'bg-leaf-50 text-leaf-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {off.verificationStatus}
                      </span>
                    </div>
                    <p className="text-xs text-earth-700 font-medium">{off.officerName}</p>
                    <p className="text-xs text-earth-500">{off.department}</p>
                    <p className="text-xs font-mono text-navy-700">{off.contactMasked}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteOfficer(off.id)}
                    className="p-1.5 text-earth-400 hover:text-danger-600 self-start"
                    aria-label="Remove officer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ── TAB 5: LGD Data Manager ───────────────────── */}
      {tab === 'lgd' && (
        <div className="space-y-4">
          <div className="card p-5 bg-white">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-earth-800">
                  Local Government Directory (LGD) — Bihar Sample Dataset
                </h3>
                <p className="text-xs text-earth-500">
                  Supports dual Rural (Block &gt; GP &gt; Ward) and Urban (ULB &gt; Ward) trees.
                  Full Bihar bulk CSV import ready for backend integration.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-leaf-50 text-leaf-700 text-xs font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" /> State: Bihar (BR)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {BIHAR_DISTRICTS.map((dist) => (
                <div key={dist.id} className="p-4 rounded-lg border border-earth-200 bg-earth-50/50 space-y-2 text-xs">
                  <div className="flex justify-between font-bold text-earth-800 text-sm">
                    <span>{dist.name[locale]}</span>
                    <span className="font-mono text-navy-700">LGD: {dist.lgdCode}</span>
                  </div>
                  <p className="text-earth-500">Division: {dist.division[locale]}</p>
                  <div className="pt-2 border-t border-earth-200">
                    <strong className="text-leaf-700">Rural Blocks ({dist.blocks.length}):</strong>
                    <ul className="list-disc pl-4 mt-1 text-earth-600">
                      {dist.blocks.map((b) => (
                        <li key={b.id}>
                          {b.name[locale]} ({b.panchayats.length} GPs loaded)
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-earth-200">
                    <strong className="text-navy-700">Urban ULBs ({dist.urbanBodies.length}):</strong>
                    <ul className="list-disc pl-4 mt-1 text-earth-600">
                      {dist.urbanBodies.map((u) => (
                        <li key={u.id}>
                          {u.name[locale]} ({u.type})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

