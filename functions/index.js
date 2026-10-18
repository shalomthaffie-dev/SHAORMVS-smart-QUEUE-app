const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.database();

exports.joinQueue = functions.https.onCall(async (data, context) => {
  try {
    const name = (data.name || "").toString().trim();
    const phone = (data.phone || "").toString().trim();
    const office = (data.office || "").toString().trim();
    if (!name || !phone || !office) {
      throw new functions.https.HttpsError('invalid-argument', 'All fields required');
    }
    const officeKey = office.replace(/[^a-zA-Z0-9]/g, '_');
    const ticketsRef = db.ref("queues/" + officeKey + "/tickets");
    const snap = await ticketsRef.once('value');
    const count = snap.numChildren() + 1;
    const ticketNumber = office.substring(0,3).toUpperCase() + "-" + String(count).padStart(3,'0');
    const newRef = ticketsRef.push();
    const ticket = {
      name: name,
      phone: phone,
      office: office,
      officeKey: officeKey,
      ticketNumber: ticketNumber,
      ticketId: newRef.key,
      status: "waiting",
      createdAt: Date.now()
    };
    await newRef.set(ticket);
    await db.ref("ticketLookup/" + newRef.key).set({ office: office, officeKey: officeKey, ticketId: newRef.key });
    console.log("Ticket created: " + ticketNumber);
    return { ticketNumber: ticketNumber, ticketId: newRef.key, office: office };
  } catch (err) {
    console.error(err);
    throw new functions.https.HttpsError('internal', err.message);
  }
});

exports.staffQueueAction = functions.https.onCall(async (data, context) => {
  const action = data.action;
  const ticketId = data.ticketId;
  const office = data.office;
  if (!ticketId || !office) throw new functions.https.HttpsError('invalid-argument', 'Missing');
  const officeKey = office.replace(/[^a-zA-Z0-9]/g, '_');
  const ref = db.ref("queues/" + officeKey + "/tickets/" + ticketId);
  if (action === 'serve') await ref.update({ status: 'serving' });
  if (action === 'complete') await ref.update({ status: 'completed' });
  if (action === 'cancel') await ref.update({ status: 'cancelled' });
  return { success: true };
});