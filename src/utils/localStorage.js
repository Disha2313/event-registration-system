const STORAGE_KEY = 'EVENT_REGISTRATIONS';

// Saara data get karna
export const getRegistrations = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

// Naya registration add karna
export const addRegistration = (registration) => {
  try {
    const registrations = getRegistrations();
    const newRegistration = {
      ...registration,
      registeredAt: new Date().toISOString()
    };
    registrations.push(newRegistration);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
    return { success: true, data: newRegistration };
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return { success: false, error: 'Failed to save registration' };
  }
};

// Duplicate check karna (email ya mobile se)
export const isDuplicate = (email, mobile) => {
  const registrations = getRegistrations();
  return registrations.some(
    (reg) => reg.email === email || reg.mobile === mobile
  );
};