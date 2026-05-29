import Deck from "./components/Deck";
import { slides } from "./slides";
import "./deck.css";

export default function App() {
  return <Deck slides={slides} deckTitle="Origins of the AI Research Coach (ARC) Agents · IAS Princeton" />;
}
