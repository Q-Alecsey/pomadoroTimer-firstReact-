
import './timer.scss'

import Button from '/src/components/button/button.jsx';
import {useState, useEffect, useRef} from "react";

const Main = (props) => {

    const initialTime = useRef(props.timer);
    const conicLoader = useRef(null);

    //данный timer просто отсчитывает время таймера на главном экране
    const [timer, setTimer] = useState(initialTime.current);
    const [angle, setAngle] = useState(0);
    const [isWorking, setIsWorking] = useState(false);

    useEffect(() => {

        if (isWorking) {

            const interval = setInterval(() => {

                setTimer(prev => prev > 0 ? prev - 1 : prev);

                // прибавляем 1 для того , чтобы учесть ререндер timer
                setAngle((initialTime.current - timer + 1) / initialTime.current * 360);
            }, 1000);
            return () => clearInterval(interval);

            // !!!
        }

    }, [isWorking, timer]);

    return (
        <>
            <div className="main__timer">
                <button
                    className="main__timer-button"
                    onClick={() => setIsWorking(prev => !prev)}
                ></button>

                <div ref={conicLoader} className="main__timer-loader"
                     style={{"--angle":`${angle}deg`}}
                ></div>

                <div className="main__timer-wrapper">
                    <div style={{width:'300px', height:'86px'}}>
                        <h2 className="main__timer-title">
                            {(() => {

                                const hours = `${Math.floor(timer/3600) < 10 ? '0' + Math.floor(timer/3600) : Math.floor(timer/3600)}`;
                                const minutes = `${Math.floor(timer/60) % 60 < 10 ? '0' + Math.floor(timer/60) % 60: Math.floor(timer/60) % 60}`;
                                const seconds = `${Math.floor(timer%3600%60) < 10 ? '0' + Math.floor(timer%3600%60) : Math.floor(timer%3600%60)}`;

                                return `${hours}:${minutes}:${seconds}`;
                            })()}
                        </h2>
                        <p className={`main__timer-stopped${isWorking ? " stopped" : ""}`}>Stopped</p>
                    </div>
                </div>
            </div>

            <div className="main__reset-wrapper">
                <Button size="2em" onClick={() => {
                    setTimer(initialTime.current);
                    setIsWorking(false);
                    setAngle(0);
                }}>Reset</Button>
            </div>
        </>
    )
}

export default Main;