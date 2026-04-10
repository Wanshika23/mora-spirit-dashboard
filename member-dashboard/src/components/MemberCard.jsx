import { motion } from 'framer-motion';
import { User, Briefcase } from 'lucide-react';

function MemberCard({ member, isSelected, onSelect }) {
  return (
    <motion.div 
      className="glass-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      style={{
        padding: "24px",
        cursor: "pointer",
        position: "relative",
        border: isSelected ? "2px solid var(--accent-primary)" : "1px solid var(--card-border)",
        boxShadow: isSelected ? "0 0 20px rgba(139, 92, 246, 0.3)" : "0 4px 30px rgba(0, 0, 0, 0.1)",
      }}
      onClick={() => onSelect(member)}
    >
      {isSelected && (
        <motion.div 
          layoutId="selected-indicator"
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: 'var(--accent-primary)',
            boxShadow: '0 0 10px var(--accent-primary)'
          }}
        />
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
        <div style={{ padding: '8px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '8px', color: 'var(--accent-secondary)' }}>
          <User size={24} />
        </div>
        <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '600' }}>{member.name}</h3>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.95rem' }}>
        <Briefcase size={16} />
        <p style={{ margin: 0 }}>{member.role || 'Member'}</p>
      </div>

      <button 
        style={{
          width: '100%',
          background: isSelected ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)',
          color: isSelected ? 'white' : 'var(--text-primary)',
          border: '1px solid',
          borderColor: isSelected ? 'var(--accent-primary)' : 'rgba(255,255,255,0.1)',
          padding: '10px',
          borderRadius: '8px',
          fontWeight: '500',
          cursor: 'pointer',
          transition: 'all 0.2s',
          fontFamily: 'Outfit, sans-serif'
        }}
      >
        {isSelected ? 'Selected' : 'Select Member'}
      </button>
    </motion.div>
  );
}

export default MemberCard;