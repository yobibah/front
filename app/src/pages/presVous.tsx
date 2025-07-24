import { useEffect, useState } from "react";
import ChargementPage from "../component/chargement";

const PresVous = () => {
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <ChargementPage />;
  }

  
};

export default PresVous;
