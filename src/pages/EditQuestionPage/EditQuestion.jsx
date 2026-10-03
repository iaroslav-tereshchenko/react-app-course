import { useActionState } from "react";
import cls from "./EditQuestionPage.module.css";
import { Loader } from "../../components/Loader";
import { QuestionForm } from "../../components/QuestionForm";
import { delay } from "../../helpers/delay";
import { API_URL } from "../../constants/global.constants";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { formatDate } from "../../helpers/formatDate";
import { useFetch } from "../../hooks/useFetch";

export const EditQuestion = ({ initialState = {} }) => {
    const navigate = useNavigate();
    const { id } = useParams();

    const editCardAction = async (_prevValue, formData) => {
        try {
            await delay();

            const newQuestion = Object.fromEntries(formData);
            const resources = formData.get("resources").trim();
            const completed = newQuestion.completed === "on";

            const response = await fetch(`${API_URL}/react/${id}`, {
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
            toast.error(err.message);
            return {};
        }
    };

    const [form, formAction, isPending] = useActionState(editCardAction, initialState);

    const [removeQuestion, isQuestionRemoving] = useFetch(async () => {
        await fetch(`${API_URL}/react/${id}`, {
            method: "DELETE",
        });

        toast.success("Question was successfully removed");
        navigate("/");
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
                    state={form}
                    isPending={isPending || isQuestionRemoving}
                    submitButtonTitle="edit question"
                />
            </div>
        </>
    );
};
