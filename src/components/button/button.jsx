
import button from './button.module.scss';

const Button = (props) => {

    return (
        <>
            <button
                className={button.button}
                style={{'fontSize':props.size}}
                onClick={props.onClick}
                >{props.children}
            </button>
        </>
    )
}

export default Button;