import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Counter from "./Components/Counter";
import NameInput from "./Components/NameInput";
import Toggle from "./Components/Toggle";
import TodoList from "./Components/TodoList";
import ProfileForm from "./Components/ProfileForm";
import NestedState from "./Components/NestedState";
import MultiStateForm from "./Components/MultiStateForm";
import DelayedMessage from "./Components/DelayedMessage";
import Calculator from "./Components/Calculator";
import RandomColorBox from "./Components/RandomColorBox";
import DynamicForm from "./Components/DynamicForm";
import UndoRedo from "./Components/UndoRedo";
import WizardForm from "./Components/WizardForm";
import CelsiusToFahrenheit from "./Components/CelsiusToFahrenheit";
import LikeButton from "./Components/LikeButton";
import FontSizer from "./Components/FontSizer";
import CardSwitcher from "./Components/CardSwitcher";
import MultiplicationTable from "./Components/MultiplicationTable";

function App() {
  const [example, setExample] = useState(0);

  return (
    <div className="app-container">
      <div className="example-selector">
        <h2>Melyik példát szeretnéd látni?</h2>
        <div className="dropdown-container">
          <select 
            className="example-dropdown" 
            value={example} 
            onChange={(e) => setExample(Number(e.target.value))}
          >
            <option value={0}>Minden példa</option>
            <option value={1}>1: Számláló</option>
            <option value={2}>2: Név bevitel</option>
            <option value={3}>3: Kapcsoló</option>
            <option value={4}>4: Teendők lista</option>
            <option value={5}>5: Profil űrlap</option>
            <option value={6}>6: Többszintű objektum állapot</option>
            <option value={7}>7: Több mezős űrlap</option>
            <option value={8}>8: Lépésenkénti űrlap</option>
            <option value={9}>9: Késleltetett üzenet</option>
            <option value={10}>10: Egyszerű számológép</option>
            <option value={11}>11: Véletlenszerű színű doboz</option>
            <option value={12}>12: Dinamikus űrlap</option>
            <option value={13}>13: Visszavonás/Újra művelet</option>
            <option value={14}>14: Celsius-Fahrenheit átváltó</option>
            <option value={15}>15: Tetszik gomb</option>
            <option value={16}>16: Betűméret növelő/csökkentő</option>
            <option value={17}>17: Kártya váltó</option>
            <option value={18}>18: Szorzótábla</option>
          </select>
          <span className="dropdown-arrow">▼</span>
        </div>
      </div>

      <div className="examples-grid">
        {example == 1 || example == 0 ? <div className="example-component"><Counter /></div> : null}
        {example == 2 || example == 0 ? <div className="example-component"><NameInput /></div> : null}
        {example == 3 || example == 0 ? <div className="example-component"><Toggle /></div> : null}
        {example == 4 || example == 0 ? <div className="example-component"><TodoList /></div> : null}
        {/*Objektum állapot*/}
        {example == 5 || example == 0 ? <div className="example-component"><ProfileForm /></div> : null}
        {/*Többszintű objektum állapot kezelése*/}
        {example == 6 || example == 0 ? <div className="example-component"><NestedState /></div> : null}
        {example == 7 || example == 0 ? <div className="example-component"><MultiStateForm /></div> : null}
        {example == 8 || example == 0 ? <div className="example-component"><WizardForm /></div> : null}
        {/*órán nem voltak*/}
        {example == 9 || example == 0 ? <div className="example-component"><DelayedMessage /></div> : null}
        {example == 10 || example == 0 ? <div className="example-component"><Calculator /></div> : null}
        {example == 11 || example == 0 ? <div className="example-component"><RandomColorBox /></div> : null}
        {example == 12 || example == 0 ? <div className="example-component"><DynamicForm /></div> : null}
        {example == 13 || example == 0 ? <div className="example-component"><UndoRedo /></div> : null}

        {/*feladatok*/}
        {example == 14 || example == 0 ? <div className="example-component"><CelsiusToFahrenheit /></div> : null}
        {example == 15 || example == 0 ? <div className="example-component"><LikeButton /></div> : null}
        {example == 16 || example == 0 ? <div className="example-component"><FontSizer /></div> : null}
        {example == 17 || example == 0 ? <div className="example-component"><CardSwitcher /></div> : null}
        {example == 18 || example == 0 ? <div className="example-component"><MultiplicationTable /></div> : null}
      </div>
    </div>
  );
}

export default App;
