import { Button } from "../../components/Button";
import cls from "./QuestionPage.module.css";
import { Badge } from "../../components/Badge";
import { useEffect, useEffectEvent, useId, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import { API_URL } from "../../constants/global.constants";
import { Loader, SmallLoader } from "../../components/Loader";
import { useAuth } from "../../hooks/useAuth";
import type { IQuestionCard } from "../../types/global.types";
import { BADGE_ENUM } from "../../types/global.enums";

export const QuestionPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const checkboxId = useId();
    const { isAuth } = useAuth();

    const [card, setCard] = useState<IQuestionCard | null>(null);

    const [fetchCard, isCardFetching] = useFetch(async () => {
        const response = await fetch(`${API_URL}/react/${id}`);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const result = await response.json();
        setCard(result);
    });

    const [updateCard, isCardUpdating] = useFetch(async (completed: boolean) => {
        const response = await fetch(`${API_URL}/react/${id}`, {
            method: "PATCH",
            body: JSON.stringify({
                completed: completed,
            }),
        });
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const result = await response.json();
        setCard(result);
    });

    const onMount = useEffectEvent(() => {
        fetchCard();
    });

    useEffect(() => {
        onMount();
    }, []);

    if (isCardFetching) return <Loader />;
    if (!card) return null;

    const levelVariant = card.level === 1 ? BADGE_ENUM.SUCCESS : card.level === 2 ? BADGE_ENUM.WARNING : BADGE_ENUM.ALERT;
    const completedVariant = card.completed ? BADGE_ENUM.SUCCESS : BADGE_ENUM.ALERT;

    const onCheckboxChangeHandler = () => {
        updateCard(!card.completed);
    };

    return (
        <>
            <div className={cls.container}>
                <div className={cls.cardLabels}>
                    <Badge variant={levelVariant}>Level {card.level}</Badge>
                    <Badge variant={completedVariant}>{card.completed ? "Completed" : "Not completed"}</Badge>
                    {card?.editDate && <p className={cls.cardEditDate}> Edited: {card.editDate}</p>}
                </div>

                <h5 className={cls.cardTitle}>{card.question}</h5>

                <p className={cls.cardDescription}>{card.description}</p>

                <div className={cls.cardAnswerWrapper}>
                    <label>short answer:</label>
                    <p className={cls.cardAnswer}>{card.answer}</p>
                </div>

                <ul className={cls.cardLinks}>
                    Resources:
                    {card.resources.map((link, index) => {
                        return (
                            <li key={index}>
                                <a href={link.trim()} target="_blank" rel="noreferrer">
                                    {link.trim()}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <label htmlFor={checkboxId} className={cls.cardCheckbox}>
                    <input
                        className={cls.checkbox}
                        type="checkbox"
                        id={checkboxId}
                        checked={card.completed}
                        onChange={onCheckboxChangeHandler}
                        disabled={isCardUpdating}
                    />
                    <span>mark question as completed</span>
                    {isCardUpdating && <SmallLoader />}
                </label>

                {isAuth && (
                    <Button isDisabled={isCardUpdating} onClick={() => navigate(`/editquestion/${card.id}`)}>
                        edit question
                    </Button>
                )}
                <Button isDisabled={isCardUpdating} onClick={() => navigate("/")}>
                    back
                </Button>
            </div>
        </>
    );
};
