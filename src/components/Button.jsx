import cls from "./Button.module.css";

export const Button = (props) => {
    console.log(props);
    const isPrimary = true;

    return (
        <button className={isPrimary ? cls.primary : cls.special} onClick={props.onClick}>
            {props.children}
        </button>
    );
};
