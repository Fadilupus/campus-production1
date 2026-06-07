import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import TeamMemberCard from './TeamMemberCard';

// Compact version for the Home page
export function TeamSectionCompact() {
  const { data: members = [] } = useQuery({
    queryKey: ['team'],
    queryFn: () => base44.entities.Team.list('display_order'),
  });

  if (members.length === 0) return null;

  return (
    <section className="py-20 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">DAS TEAM</p>
        <h2 className="font-heading font-bold text-4xl md:text-5xl tracking-tight mb-12">
          Über uns<span className="text-primary">.</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {members.map((member, i) => (
            <TeamMemberCard key={member.id} member={member} i={i} compact />
          ))}
        </div>
      </div>
    </section>
  );
}

// Full version for About page
export default function TeamSection() {
  const { data: members = [] } = useQuery({
    queryKey: ['team'],
    queryFn: () => base44.entities.Team.list('display_order'),
  });

  if (members.length === 0) return null;

  return (
    <section className="py-20 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">DAS TEAM</p>
        <h2 className="font-heading font-bold text-4xl md:text-5xl tracking-tight mb-12">
          Über uns<span className="text-primary">.</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, i) => (
            <TeamMemberCard key={member.id} member={member} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}