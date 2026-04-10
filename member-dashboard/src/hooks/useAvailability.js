import { useState } from 'react';
import { checkAvailability } from '../services/api';
import toast from 'react-hot-toast';

export const useAvailability = () => {
  const [isChecking, setIsChecking] = useState(false);
  const [availabilityResult, setAvailabilityResult] = useState(null);

  const check = async (msp_id, date) => {
    if (!msp_id || !date) return toast.error("Please select a member and a date.");
    
    setIsChecking(true);
    setAvailabilityResult(null); // reset

    try {
      const result = await checkAvailability(msp_id, date);
      setAvailabilityResult(result);
      if (result.available) {
        toast.success("Member is available!");
      } else {
        toast.error("Member is busy for the selected date.");
      }
    } catch (err) {
      toast.error("Error checking availability. Please try again.");
    } finally {
      setIsChecking(false);
    }
  };

  const resetResult = () => setAvailabilityResult(null);

  return { check, isChecking, availabilityResult, resetResult };
};
