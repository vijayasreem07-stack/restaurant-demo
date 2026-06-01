/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';

import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// Connectivity validation helper as per skill requirements
export async function testFirestoreConnection() {
  try {
    // Attempt a light read to test connection
    await getDocFromServer(doc(db, '_connection_test_internal_', 'ping'));
    console.log("Firebase connection initialized successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Firebase client appears to be offline. Verify network connectivity.");
    } else {
      console.log("Initial Firestore connection test complete (database is active).");
    }
  }
}

// Trigger initial test
testFirestoreConnection();
