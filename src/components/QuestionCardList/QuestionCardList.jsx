import cls from "./QuestionCardList.module.css";
import { QuestionCard } from "../QuestionCard";

export const QuestionCardList = ({ questions }) => {
    return (
        <div className={cls.cardList}>
            {questions.map((card, index) => {
                return <QuestionCard card={card} key={index} />;
            })}
        </div>
    );
};
