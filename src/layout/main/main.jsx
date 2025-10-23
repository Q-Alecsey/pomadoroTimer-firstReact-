
import './main.scss'

import Timer from '/src/components/timer/timer.jsx'
import Settings from '/src/components/settings/settings.jsx'
import {useState} from "react";

const Main = () => {

    const [showSettings, setShowSettings] = useState(false);

    //timer для синхронизации на главном меню и вкладке settings
    const [timer, setTimer] = useState(10);

    return (
        <main className="main">
            <div className="main__center">
                <h1 className="main__title">Pomadoro Timer</h1>

                {showSettings ? <Settings timer={timer}></Settings> : <Timer timer={timer}></Timer>}

                <div className="main__settings-for__button">
                    <button className="main__settings-button"
                            onClick={() => setShowSettings(!showSettings)}></button>
                </div>
            </div>
        </main>
    )
}

export default Main;