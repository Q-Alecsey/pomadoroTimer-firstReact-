
import "./settings.scss"

import Button from "/src/components/button/button.jsx"
import Input from "/src/components/input/input.jsx"

import {useState} from "react";

const Settings = ({timer}) => {

    // Включение/Выключение Input'ов
    const [hoursInput, setHoursInput] = useState(false);
    const [minutesInput, setMinutesInput] = useState(false);
    const [secondsInput, setSecondsInput] = useState(false);

    return (
        <div className="main__settings">
            <h2 className="main__settings-title">Settings</h2>

            <article className="main__settings-change__timer">
                <div className="settings-change__hours">
                    {hoursInput ?
                        <Input maxlength={2} onBlur={() => setHoursInput(!hoursInput)}></Input> :
                        <h2 className="settings-change__hours-content" onClick={() => setHoursInput(!hoursInput)}>
                            {`${Math.floor(timer/3600) < 10 ? '0' + Math.floor(timer/3600) : Math.floor(timer/3600)}`}
                        </h2>
                    }
                </div>
                :
                <div className="settings-change__minutes">
                    {minutesInput ?
                        <Input maxlength={2} onBlur={() => setMinutesInput(!minutesInput)}></Input> :
                        <h2 className="settings-change__hours-content" onClick={() => setMinutesInput(!minutesInput)}>
                            {`${Math.floor(timer/60) % 60 < 10 ? '0' + Math.floor(timer/60) % 60: Math.floor(timer/60) % 60}`}
                        </h2>
                    }
                </div>
                :
                <div className="settings-change__seconds">
                    {secondsInput ?
                        <Input maxlength={2} onBlur={() => setSecondsInput(!secondsInput)}></Input> :
                        <h2 className="settings-change__hours-content" onClick={() => setSecondsInput(!secondsInput)}>
                            {`${Math.floor(timer%3600%60) < 10 ? '0' + Math.floor(timer%3600%60) : Math.floor(timer%3600%60)}`}
                        </h2>
                    }
                </div>

            </article>

            <p className="main__settings-prompt">Click on that area, which you want to change</p>

            <div className="main__settings-submit__wrapper">
                <Button>Save</Button>
            </div>
        </div>
    )
}

export default Settings;