import { useState } from "react";
import VoterCard from "./VoterCard";
import VoterForm from "./VoterForm";
import "./index.css";

function App() {
  const [userData, setUserData] = useState(null);

  return (
    <>
      {!userData ? (
        <VoterForm onSubmit={setUserData} />
      ) : (
        <VoterCard data={userData} />
      )}
    </>
  );
}

export default App;