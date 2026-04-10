import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Search, CheckCircle2, UserX, Info } from "lucide-react";

import { useMembers } from "./hooks/useMembers";
import { useAvailability } from "./hooks/useAvailability";

import MemberCard from "./components/MemberCard";
import SkeletonLoader from "./components/SkeletonLoader";

function App() {
  const { members, loading, error, searchQuery, setSearchQuery } = useMembers();
  const { check, isChecking, availabilityResult, resetResult } = useAvailability();

  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");

  const handleMemberSelect = (member) => {
    if (selectedMember?.id === member.id) {
      setSelectedMember(null);
    } else {
      setSelectedMember(member);
    }
    resetResult();
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    resetResult();
  };

  const handleCheckAvailability = () => {
    if (!selectedMember || !selectedDate) {
      toast.error("Please select a member and a date");
      return;
    }
    check(selectedMember.id, selectedDate);
  };

  // Get today's date for 'min' attribute in date picker
  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <Toaster position="top-right" toastOptions={{
        style: { background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
      }} />
      
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="header-section"
        >
          <h1 className="header-title">MoraSpirit Dashboard</h1>
          <p className="header-subtitle">Find and schedule availability for all members</p>
        </motion.div>

        {/* Top Control Panel */}
        <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px', display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center', justifyContent: 'space-between' }}>
          
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', flex: 1 }}>
            {/* Search Input */}
            <div style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
              <Search style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-secondary)' }} size={20} />
              <input 
                type="text" 
                placeholder="Search member by name..." 
                className="glass-input"
                style={{ width: '100%', paddingLeft: '40px' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            {/* Date Input */}
            <div style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
              <Calendar style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-secondary)' }} size={20} />
              <input 
                type="date" 
                className="glass-input"
                style={{ width: '100%', paddingLeft: '40px' }}
                value={selectedDate}
                onChange={handleDateChange}
                min={today}
              />
            </div>
          </div>

          <button 
            className="primary-btn" 
            onClick={handleCheckAvailability}
            disabled={!selectedMember || !selectedDate || isChecking}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            {isChecking ? 'Checking...' : 'Check Availability'}
          </button>
        </div>

        {/* Availability Result Indicator */}
        <AnimatePresence>
          {availabilityResult && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden', marginBottom: '32px' }}
            >
              <div 
                style={{ 
                  padding: '20px', 
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  background: availabilityResult.available ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  border: `1px solid ${availabilityResult.available ? 'var(--success)' : 'var(--danger)'}`,
                }}
              >
                {availabilityResult.available ? (
                  <CheckCircle2 color="var(--success)" size={32} />
                ) : (
                  <UserX color="var(--danger)" size={32} />
                )}
                
                <div>
                  <h3 style={{ margin: '0 0 4px 0', color: availabilityResult.available ? 'var(--success)' : 'var(--danger)' }}>
                    {availabilityResult.available ? `${selectedMember?.name} is Available!` : `${selectedMember?.name} is Busy`}
                  </h3>
                  {!availabilityResult.available && availabilityResult.reason && (
                    <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                      <Info size={16} /> Reason: {availabilityResult.reason}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Members Grid */}
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Team Members</span>
            <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>
              {!loading && `${members.length} found`}
            </span>
          </h2>
          
          {error && <div style={{ color: 'var(--danger)', padding: '20px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>{error}</div>}
          
          {loading ? (
            <SkeletonLoader />
          ) : members.length === 0 ? (
             <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
               <UserX size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
               <h3>No members found</h3>
               <p>Try adjusting your search query.</p>
             </div>
          ) : (
            <motion.div 
              className="grid-layout"
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05 }
                }
              }}
            >
              {members.map((member) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  isSelected={selectedMember?.id === member.id}
                  onSelect={handleMemberSelect}
                />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;