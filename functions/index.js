const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();
const db = admin.firestore();
const rtdb = admin.database();

// Callable function to promote a user to admin
// Caller must be authenticated. If no admins exist, first caller becomes admin (bootstrap).
// Otherwise, only existing admins can promote users.
exports.promoteToAdmin = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Request has no valid auth token.');
  }

  const callerUid = context.auth.uid;
  const targetUid = data.uid || callerUid; // If no target specified, promote self

  if (!targetUid) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing target UID');
  }

  try {
    // Check if any admins exist
    const adminsSnapshot = await rtdb.ref('admins').once('value');
    const hasExistingAdmins = adminsSnapshot.exists();

    // If no admins exist, allow bootstrap (promote caller to admin)
    // Otherwise, check if caller is admin
    if (hasExistingAdmins) {
      if (!adminsSnapshot.child(callerUid).exists()) {
        throw new functions.https.HttpsError('permission-denied', 'Only admins can promote users.');
      }
    }

    // Set user role in Firestore users collection
    await db.collection('users').doc(targetUid).set({ role: 'admin' }, { merge: true });

    // Mark in RTDB admins collection
    await rtdb.ref(`admins/${targetUid}`).set(true);

    // Also mark in Firestore admins collection for consistency
    await db.collection('admins').doc(targetUid).set({ promoted_at: admin.firestore.FieldValue.serverTimestamp() });

    return { success: true, message: 'User promoted to admin' };
  } catch (err) {
    console.error('promoteToAdmin error', err);
    throw new functions.https.HttpsError('internal', 'Failed to promote user: ' + err.message);
  }
});
