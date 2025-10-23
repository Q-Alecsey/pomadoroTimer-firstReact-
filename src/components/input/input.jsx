
import input from './input.module.scss';

const Input = (props) => {

    console.log(props.maxlength)

    return (
        <input autoFocus maxLength={props.maxlength} onBlur={props.onBlur} type="text" className={input.input}/>
    )
}

export default Input;