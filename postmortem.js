const fs = require('fs');
const path = require('path');

exports.generatePostmortem = async (incident) => {
  const content = `=== Incident Postmortem Report ===
Incident ID: ${incident.id}
Type: ${incident.type}
Severity: ${incident.severity}
Details: ${incident.details}
Target: ${incident.target}
Timestamp: ${new Date().toLocaleString()}

Summary:
Automated incident response was executed.
System isolated, rollback performed, and notification sent.

===========================================`;

  const filePath = path.join(__dirname, '..', 'postmortem.txt');
  fs.writeFileSync(filePath, content);
  console.log('Postmortem report generated.');
  return filePath;
};
