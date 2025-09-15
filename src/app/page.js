import {useState} from "react";

export default function Home() {
  const [corAtiva, setCorAtiva] = useState(1)

  const trocaCor = () => {
    setCorAtiva((corAtiva % 3)+1)
  }

  const corVermelha = corAtiva === 1 ? "active": "inactive";
  const corAmarela = corAtiva === 1 ? "active": "inactive";
  const corVerde = corAtiva === 1 ? "active": "inactive";
}
