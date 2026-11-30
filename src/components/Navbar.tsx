import React, { useState } from 'react';
import {
  ShieldCheck, History, UserCheck, Info, ChevronDown,
  ClipboardList, Search, TrendingUp, KeyRound, FileText,
  LayoutDashboard, BarChart3, Kanban
} from 'lucide-react';
import { UserRole, UserProfile } from '../types';
import { SYSTEM_USERS } from '../data/mockData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  onOpenTeamInfo: () => void;
  onOpenLoginModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab, setActiveTab, currentUser, setCurrentUser,
  onOpenTeamInfo, onOpenLoginModal
}) => {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const isCustomer = currentUser.role === 'customer';

  const module1Tabs = [
    { id: 'scanner',  label: 'Security Scanner', icon: ShieldCheck },
    { id: 'history',  label: 'Scan History',      icon: History },
    { id: 'profile',  label: 'Profile & RBAC',    icon: UserCheck },
  ];

  const module2TabsStaff = [
    { id: 'assessment', label: 'Assessment Setup', icon: ClipboardList },
    { id: 'findings',   label: 'Findings Search',  icon: Search },
    { id: 'progress',   label: 'Progress Monitor', icon: TrendingUp },
  ];

  const module2TabsCustomer = [
    { id: 'my-requests', label: 'My Requests', icon: FileText },
    { id: 'progress',    label: 'My Progress',  icon: TrendingUp },
  ];

  const module2Tabs = isCustomer ? module2TabsCustomer : module2TabsStaff;

  const module3TabsStaff = [
    { id: 'executive', label: 'Executive Dashboard', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics & Charts',  icon: BarChart3 },
    { id: 'kanban',    label: 'Inquiries Kanban',   icon: Kanban },
    { id: 'reports',   label: 'Reports & Exports',  icon: FileText },
  ];
  const module3TabsCustomer = [
    { id: 'executive', label: 'Executive Summary', icon: LayoutDashboard },
    { id: 'analytics', label: 'Risk Analytics',    icon: BarChart3 },
    { id: 'reports',   label: 'Executive Report',  icon: FileText },
  ];
  const module3Tabs = isCustomer ? module3TabsCustomer : module3TabsStaff;

  const getRoleBadge = (role: UserRole) => {
    const map: Record<string, string> = {
      manager: 'badge-critical', assessor: 'badge-high',
      developer: 'badge-medium', admin: 'badge-info', customer: 'badge-success'
    };
    return map[role] || 'badge-success';
  };

  const getRoleTitle = (role: UserRole) => {
    const map: Record<string, string> = {
      manager: 'Security Manager', assessor: 'Security Assessor',
      developer: 'Remediation Developer', admin: 'Security Admin', customer: 'Customer / Org'
    };
    return map[role] || 'Customer / Org';
  };

  const dotColor = (role: UserRole) => {
    const map: Record<string, string> = {
      admin: '#06b6d4', customer: '#10b981', developer: '#f59e0b',
      assessor: '#8b5cf6', manager: '#ef4444'
    };
    return map[role] || '#6b7280';
  };

  const tabBtn = (isActive: boolean, _moduleType: 'M1' | 'M2' | 'M3' = 'M1'): React.CSSProperties => {
    return {
      display: 'flex', alignItems: 'center', gap: '0.4rem',
      padding: '0.42rem 0.78rem', borderRadius: '6px',
      border: isActive ? '1px solid var(--accent-primary)' : '1px solid transparent',
      background: isActive ? 'var(--accent-primary)' : 'transparent',
      color: isActive ? '#ffffff' : 'var(--text-secondary)',
      fontWeight: isActive ? 600 : 500, fontSize: '0.79rem',
      cursor: 'pointer', transition: 'background-color 0.15s, color 0.15s', whiteSpace: 'nowrap' as const,
    };
  };

  return (
    <header className="no-print" style={{
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--bg-canvas)',
      position: 'sticky', top: 0, zIndex: 100
    }}>
      {/* Top Row */}
      <div style={{
        maxWidth: '1440px', margin: '0 auto', padding: '0.7rem 1.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem'
      }}>

        {/* Brand */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
          onClick={() => setActiveTab('scanner')}
        >
          <img
            src="/cybershield-emblem.png"
            alt="CyberShield Logo"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              objectFit: 'cover',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)'
            }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{
                fontSize: '1.12rem', fontWeight: 700, letterSpacing: '0.01em', color: 'var(--text-primary)'
              }}>CyberShield</span>
              <span style={{
                fontSize: '0.62rem', fontWeight: 600, padding: '0.15rem 0.45rem',
                borderRadius: '4px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)'
              }}>Enterprise</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.68rem', color: 'var(--text-dim)', fontWeight: 500 }}>
              Web Application Security &amp; Risk Platform
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <button
            onClick={onOpenTeamInfo}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '0.72rem', gap: '0.4rem' }}
          >
            <Info size={13} color="var(--accent-text)" /><span>Platform Info</span>
          </button>

          <button
            onClick={onOpenLoginModal}
            className="btn btn-secondary btn-sm"
            style={{
              fontSize: '0.72rem', gap: '0.4rem',
              background: 'var(--accent-soft)',
              borderColor: 'var(--accent-primary)',
              color: 'var(--accent-text)'
            }}
          >
            <UserCheck size={13} color="var(--accent-text)" /><span>Switch Role</span>
          </button>

          {/* Role Badge Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.55rem',
                background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)',
                padding: '0.4rem 0.75rem', borderRadius: '10px',
                color: 'var(--text-main)', cursor: 'pointer', fontSize: '0.8rem'
              }}
            >
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: dotColor(currentUser.role) }} />
              <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
                <div style={{ fontWeight: 600, fontSize: '0.78rem' }}>{currentUser.name}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>{getRoleTitle(currentUser.role)}</div>
              </div>
              <ChevronDown size={13} color="var(--text-muted)" />
            </button>

            {showRoleDropdown && (
              <div style={{
                position: 'absolute', right: 0, top: '115%', width: '270px',
                background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)',
                borderRadius: '12px', boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
                padding: '0.5rem', zIndex: 200
              }}>
                <div style={{ padding: '0.4rem 0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Active Persona (RBAC)
                  </span>
                  <span className={`badge ${getRoleBadge(currentUser.role)}`} style={{ fontSize: '0.62rem' }}>
                    {currentUser.role}
                  </span>
                </div>
                <div style={{ borderTop: '1px solid var(--border-subtle)', margin: '0.25rem 0 0.4rem' }} />

                {SYSTEM_USERS.map(user => (
                  <div
                    key={user.id}
                    onClick={() => { setCurrentUser(user); setShowRoleDropdown(false); setActiveTab('scanner'); }}
                    style={{
                      padding: '0.5rem 0.75rem', borderRadius: '8px', cursor: 'pointer',
                      display: 'flex', flexDirection: 'column', gap: '0.1rem',
                      background: currentUser.id === user.id ? 'rgba(6,182,212,0.15)' : 'transparent'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.8rem' }}>{user.name}</span>
                      <span className={`badge ${getRoleBadge(user.role)}`} style={{ fontSize: '0.6rem' }}>{user.role}</span>
                    </div>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{user.organization}</span>
                  </div>
                ))}

                <div style={{ borderTop: '1px solid var(--border-subtle)', margin: '0.4rem 0 0.2rem', paddingTop: '0.3rem' }}>
                  <button
                    onClick={() => { setShowRoleDropdown(false); onOpenLoginModal(); }}
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%', justifyContent: 'center', fontSize: '0.73rem' }}
                  >
                    <KeyRound size={12} /><span>Open Full RBAC Login Portal</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Tabs */}
      <div style={{
        maxWidth: '1440px', margin: '0 auto', padding: '0 1.5rem 0.55rem',
        display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap'
      }}>

        {/* Recon & Scanner Tabs */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.2rem',
          background: 'var(--bg-surface)', padding: '0.2rem',
          borderRadius: '8px', border: '1px solid var(--border-subtle)'
        }}>
          {module1Tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)} style={tabBtn(activeTab === id, 'M1')}>
              <Icon size={14} /><span>{label}</span>
            </button>
          ))}
        </div>

        {/* Assessments & Remediation Tabs */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.2rem',
          background: 'var(--bg-surface)', padding: '0.2rem',
          borderRadius: '8px', border: '1px solid var(--border-subtle)'
        }}>
          {module2Tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)} style={tabBtn(activeTab === id, 'M2')}>
              <Icon size={14} /><span>{label}</span>
            </button>
          ))}
        </div>

        {/* Executive & Governance Tabs */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.2rem',
          background: 'var(--bg-surface)', padding: '0.2rem',
          borderRadius: '8px', border: '1px solid var(--border-subtle)'
        }}>
          {module3Tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)} style={tabBtn(activeTab === id, 'M3')}>
              <Icon size={14} /><span>{label}</span>
            </button>
          ))}
        </div>

        {/* Role indicator pill */}
        <div style={{ marginLeft: 'auto', fontSize: '0.68rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: dotColor(currentUser.role) }} />
          {isCustomer
            ? 'Customer Portal'
            : `${getRoleTitle(currentUser.role)}`}
        </div>
      </div>
    </header>
  );
};
