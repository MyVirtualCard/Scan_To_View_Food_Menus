import { useEffect } from 'react';
import { toast } from 'react-hot-toast';

let offlineToastId = null;

const useNetworkToast = () => {
  useEffect(() => {
    const handleOnline = () => {
      if (offlineToastId) {
        toast.dismiss(offlineToastId);
        offlineToastId = null;
      }
      toast.success('Back Online');
    };

    const handleOffline = () => {
      offlineToastId = toast.error('No Internet Connection', {
        duration: Infinity, // stays until manually dismissed
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initialize based on current state
    if (!navigator.onLine) {
      handleOffline();
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
};

export default useNetworkToast;
