const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const { isolateSystem } = require('./scripts/isolate');
const { rollbackChanges } = require('./scripts/rollback');
const { sendNotification } = require('./scripts/notify');
const { generatePostmortem } = require('./scripts/postmortem');

const app = express();
app.use(bodyParser.json());
const PORT = 3000;

// Detection trigger
app.post('/detect', async (req, res) => {
  try {
    const incident = req.body;

    console.log('Incident received:', incident);

    const isolationResult = await isolateSystem(incident.target);
    const rollbackResult = await rollbackChanges(incident.id);
    const notificationResult = await sendNotification(incident);
    const postmortemResult = await generatePostmortem(incident);

    const result = [
      isolationResult,
      rollbackResult,
      notificationResult,
      `Postmortem generated: ${postmortemResult}`,
    ];

    res.json({ status: 'Incident handled successfully', result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'Error handling incident', error: error.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
