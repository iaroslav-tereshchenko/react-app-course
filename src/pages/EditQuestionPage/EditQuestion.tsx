import { useActionState, type FC } from "react";
import cls from "./EditQuestionPage.module.css";
import { Loader } from "../../components/Loader";
import { QuestionForm } from "../../components/QuestionForm";
import { delay } from "../../helpers/delay";
import { API_URL } from "../../constants/global.constants";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { formatDate } from "../../helpers/formatDate";
import { useFetch } from "../../hooks/useFetch";
import type { IQuestionCard } from "../../types/global.types";

interface IEditQuestionProps {
    initialState: IQuestionCard;
}

export const EditQuestion: FC<IEditQuestionProps> = ({ initialState }) => {
    const navigate = useNavigate();

    const editCardAction = async (_prevValue: IQuestionCard, formData: FormData): Promise<IQuestionCard> => {
        try {
            await delay();

            const newQuestion = Object.fromEntries(formData);
            const resources = String(formData.get("resources") ?? "").trim();
            const completed = newQuestion.completed === "on";

            const response = await fetch(`${API_URL}/react/${initialState.id}`, {
                method: "PATCH",
                body: JSON.stringify({
                    question: newQuestion.question,
                    answer: newQuestion.answer,
                    description: newQuestion.description,
                    resources: resources.length ? resources.split(",") : [],
                    level: Number(newQuestion.level),
                    completed: completed,
                    editDate: formatDate(new Date()),
                }),
            });

            if (!response.ok) {
                throw new Error(response.statusText);
            }

            const data = await response.json();
            toast.success("Question is edited successfully");

            return data;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Something went wrong");
            return _prevValue;
        }
    };

    const [form, formAction, isPending] = useActionState<IQuestionCard, FormData>(editCardAction, initialState);

    const [removeQuestion, isQuestionRemoving] = useFetch(async () => {
        try {
            const response = await fetch(`${API_URL}/react/${initialState.id}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error(response.statusText);
            }
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            toast.success("Question was successfully removed");
            navigate("/");
        }
    });

    const removeQuestionHandler = () => {
        const shouldRemove = confirm("Are you sure?");
        shouldRemove && removeQuestion();
    };

    return (
        <>
            {(isPending || isQuestionRemoving) && <Loader />}

            <h1 className={cls.formTitle}>edit question</h1>

            <div className={cls.formContainer}>
                <button className={cls.removeButton} onClick={removeQuestionHandler} disabled={isPending || isQuestionRemoving}>
                    x
                </button>

                <QuestionForm
                    action={formAction}
                    cardState={form}
                    isPending={isPending || isQuestionRemoving}
                    submitButtonTitle="edit question"
                />
            </div>
        </>
    );
};
