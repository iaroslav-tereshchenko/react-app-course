import cls from "./QuestionCardList.module.css";
import { QuestionCard } from "../QuestionCard";
import { memo } from "react";

export const QuestionCardList = memo(({ questions }) => {
    return (
        <div className={cls.cardList}>
            {questions.map((card, index) => {
                return <QuestionCard card={card} key={index} />;
            })}
        </div>
    );
});
