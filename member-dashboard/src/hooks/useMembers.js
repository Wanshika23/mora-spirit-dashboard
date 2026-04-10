import { useState, useEffect } from 'react';
import { getMembers } from '../services/api';
import toast from 'react-hot-toast';

export const useMembers = () => {
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await getMembers();
        setMembers(data);
        setFilteredMembers(data);
      } catch (err) {
        setError("Failed to load members");
        toast.error("Failed to load members from server.");
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredMembers(members);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      setFilteredMembers(
        members.filter(member => 
          member.name.toLowerCase().includes(lowercasedQuery) ||
          member.role?.toLowerCase().includes(lowercasedQuery)
        )
      );
    }
  }, [searchQuery, members]);

  return { members: filteredMembers, loading, error, searchQuery, setSearchQuery };
};
