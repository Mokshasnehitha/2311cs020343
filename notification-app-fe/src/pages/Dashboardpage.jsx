import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1>Campus Evaluation Dashboard</h1>

      <div style={styles.cardContainer}>
        <div style={styles.card} onClick={() => navigate("/student")}>
          Student Page
        </div>

        <div style={styles.card} onClick={() => navigate("/evaluation")}>
          Evaluation
        </div>

        <div style={styles.card} onClick={() => navigate("/result")}>
          Results
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "50px" },
  cardContainer: { display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px" },
  card: {
    padding: "20px",
    width: "150px",
    background: "#4a90e2",
    color: "white",
    borderRadius: "10px",
    cursor: "pointer",
  },
};

export default Dashboard;