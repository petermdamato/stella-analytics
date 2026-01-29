const admin = require("firebase-admin");
const service_account = require("../firebase_admin_service_account.json");

admin.initializeApp({
  credential: admin.credential.cert(service_account),
  databaseURL: "https://animated-subset-418715.firebaseio.com",
});

module.exports = admin;