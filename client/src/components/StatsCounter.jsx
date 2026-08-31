import React, { useState, useEffect } from 'react';
import { Briefcase, Users, Award, ShieldCheck, Zap, Server } from 'lucide-react';
import { getStats } from '../services/api.js';

const StatsCounter = () => {
  const [stats, setStats] = useState({
    projectsDelivered: '45+',
    clientSatisfaction: '99.4%',
    uptimeSLA: '99.99%',
    activeDeployments: '120+',
  });

  useEffect(() => {
    const fetchLiveStats = async () => {
      try {
        const res = await getStats();
        if (res.success && res.data) {
          setStats((prev) => ({ ...prev, ...res.data }));
        }
      } catch (err) {
        // Keep fallback values
      }
    };
    fetchLiveStats();
  }, []);

  const items = [
    {
      label: 'Projects Delivered',
      value: stats.projectsDelivered,
      subtext: 'Across Web, AI & Cloud',
      icon: Briefcase,
      color: '#06b6d4',
    },
    {
      label: 'Client Satisfaction',
      value: stats.clientSatisfaction,
      subtext: 'High-Impact NPS Score',
      icon: Award,
      color: '#8b5cf6',
    },
    {
      label: 'Production Uptime SLA',
      value: stats.uptimeSLA,
      subtext: 'High-Availability Architecture',
      icon: ShieldCheck,
      color: '#10b981',
    },
    {
      label: 'Active Deployments',
      value: stats.activeDeployments,
      subtext: 'Continuous Cloud Infrastructure',
      icon: Server,
      color: '#3b82f6',
    },
  ];

  return (
    <section style={{ padding: '2rem 0 4rem 0', position: 'relative', zIndex: 2 }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
          }}
          className="stats-grid"
        >
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  borderRadius: '16px',
                  background: 'rgba(15, 23, 42, 0.7)',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: `${item.color}15`,
                    border: `1px solid ${item.color}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={24} color={item.color} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '1.75rem',
                      fontWeight: 800,
                      color: '#f8fafc',
                      fontFamily: 'var(--font-heading)',
                      lineHeight: 1.1,
                      marginBottom: '2px',
                    }}
                  >
                    {item.value}
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e2e8f0' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                    {item.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default StatsCounter;
