import { rtdb } from '../firebase';
import { ref, set, get, push, onValue, off } from 'firebase/database';

// Write data to a specific path
export const writeData = async (path, data) => {
  try {
    const reference = ref(rtdb, path);
    await set(reference, data);
    return true;
  } catch (error) {
    console.error('Error writing data:', error);
    throw error;
  }
};

// Read data once from a specific path
export const readData = async (path) => {
  try {
    const reference = ref(rtdb, path);
    const snapshot = await get(reference);
    return snapshot.exists() ? snapshot.val() : null;
  } catch (error) {
    console.error('Error reading data:', error);
    throw error;
  }
};

// Push new data to a list
export const pushToList = async (path, data) => {
  try {
    const reference = ref(rtdb, path);
    const newRef = push(reference);
    await set(newRef, data);
    return newRef.key;
  } catch (error) {
    console.error('Error pushing data:', error);
    throw error;
  }
};

// Subscribe to real-time updates
export const subscribeToData = (path, callback) => {
  const reference = ref(rtdb, path);
  onValue(reference, (snapshot) => {
    const data = snapshot.val();
    callback(data);
  });

  // Return unsubscribe function
  return () => off(reference);
};

// Example usage:
/*
// Write data
await writeData('users/123', { name: 'John', age: 25 });

// Read data
const userData = await readData('users/123');

// Push to a list
const newJobId = await pushToList('jobs', { 
  title: 'Web Developer', 
  salary: 50000 
});

// Subscribe to real-time updates
const unsubscribe = subscribeToData('jobs', (jobs) => {
  console.log('Jobs updated:', jobs);
});

// Later, unsubscribe when component unmounts
unsubscribe();
*/
