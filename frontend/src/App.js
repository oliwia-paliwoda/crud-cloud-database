import './App.css';
import './AllTables.jsx';
import AllTables from "./AllTables";
import DatabaseSelector from "./databaseConnectionView";
import {useState} from "react";
import 'dotenv/config'


function App() {
    const [connectionSuccess, setConnectionSuccess] = useState(false);

    const API_URL = process.env.REACT_APP_API_URL;
    console.error(API_URL);

    return (
        <div className="App">
            {connectionSuccess ? (
                <AllTables />
            ) : (
                <DatabaseSelector setConnectionSuccess={setConnectionSuccess} />
            )}
        </div>
    );
}


export default App;
