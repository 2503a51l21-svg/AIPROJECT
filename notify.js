const fs = require('fs');

exports.sendNotification = async (incident) => {
  const message = `🚨 Incident Alert 🚨
ID: ${incident.id}
Type: ${incident.type}
Severity: ${incident.severity}
Details: ${incident.details}
Target: ${incident.target}

Status: Automated response executed successfully.`;

  fs.writeFileSync('notification.txt', message);
  console.log('Notification sent.');
  return "Notification sent";
};
