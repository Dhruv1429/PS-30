import { useState } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const Cards = () => {
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("");

  const [fetching, setFetching] = useState(false);

  const handleAction = (key) => {
    setSelected(key);

    switch (key) {
      case "account":
        setStatus("Account is now secured with 2FA and strong password policy.");
        break;
      case "account-details":
        setStatus("Showing account details; processor queries user settings endpoint.");
        break;
      case "deploy":
        setStatus("Deploy pipeline started; building artifacts and running tests.");
        break;
      case "rollback":
        setStatus("Rollback initiated; restoring last stable release.");
        break;
      default:
        setStatus("");
    }
  };

  const fetchDeploymentReport = async () => {
    setFetching(true);
    setStatus("Fetching deployment report...");

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setStatus("Deployment report: 98% success rate, 20 checks completed, 3 warnings.");
    setFetching(false);
  };

  return (
    <>
      <h2>Cards</h2>
      <p>Use cards to display rich content with actions.</p>

      <Card
        title="Account Settings"
        subtitle="Privacy & security"
        body="Manage your profile details, password and two-factor authentication settings in one place."
        footer="Last updated 2 hours ago"
      >
        <div className="card-actions">
          <Button variant="primary" size="md" onClick={() => handleAction("account")}>
            Secure now
          </Button>
          <Button variant="outline" size="md" onClick={() => handleAction("account-details")}>
            View details
          </Button>
        </div>
      </Card>

      <Card
        title="Deployment Status"
        subtitle="Production pipeline"
        body="Your latest release succeeded with 16 warnings. Next deploy window at 1:00 AM."
        footer="Warn: verify feature flags"
        variant="highlighted"
      >
        <div className="card-actions">
          <Button variant="primary" size="md" onClick={() => handleAction("deploy")}>
            Redeploy
          </Button>
          <Button variant="danger" size="md" onClick={() => handleAction("rollback")}>
            Rollback
          </Button>
          <Button variant="outline" size="sm" onClick={fetchDeploymentReport} disabled={fetching}>
            {fetching ? "Loading report..." : "Fetch report"}
          </Button>
        </div>
      </Card>

      {selected && (
        <div className="card-panel" style={{ borderColor: "#4f46e5", background: "#eef2ff" }}>
          <p>
            <strong>Selected card action:</strong> {selected}
          </p>
          <p>{status}</p>
          <p>
            This simulates the processor path: <code>{`/api/cards/action/${selected}`}</code>
          </p>
        </div>
      )}
    </>
  );
};

export default Cards;