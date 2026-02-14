
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  deleteDoc, 
  doc, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../lib/firebase';

const SCENARIOS_COLLECTION = 'scenarios';

/**
 * Save a new scenario for a user
 */
export async function saveScenario(userId, name, data) {
  try {
    const docRef = await addDoc(collection(db, `users/${userId}/${SCENARIOS_COLLECTION}`), {
      name,
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  } catch (error) {
    console.error('Error adding document: ', error);
    throw error;
  }
}

/**
 * Get all scenarios for a user
 */
export async function getUserScenarios(userId) {
  try {
    const q = query(
      collection(db, `users/${userId}/${SCENARIOS_COLLECTION}`), 
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const scenarios = [];
    querySnapshot.forEach((doc) => {
      scenarios.push({ id: doc.id, ...doc.data() });
    });
    return scenarios;
  } catch (error) {
    console.error('Error getting documents: ', error);
    throw error;
  }
}

/**
 * Delete a scenario
 */
export async function deleteScenario(userId, scenarioId) {
  try {
    await deleteDoc(doc(db, `users/${userId}/${SCENARIOS_COLLECTION}`, scenarioId));
    return true;
  } catch (error) {
    console.error('Error deleting document: ', error);
    throw error;
  }
}
