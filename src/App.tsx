import Deck from "./components/Deck";
import { slides } from "./slides";
import "./deck.css";

export default function App() {
  return <Deck slides={slides} deckTitle="Anatomy of the Research Coach Agents · IAS Princeton" />;
}
