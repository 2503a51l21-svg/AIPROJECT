exports.rollbackChanges = async (incidentId) => {
  console.log(`Rolling back changes for incident: ${incidentId}`);
  await new Promise((resolve) => setTimeout(resolve, 1000)); // simulate delay
  return "Rollback executed";
};
