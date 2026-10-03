import { useActionState } from "react";
import { Loader } from "../../components/Loader";
import cls from "./AddQuestionPage.module.css";
import { toast } from "react-toastify";
import { delay } from "../../helpers/delay";
import { API_URL } from "../../constants/global.constants";
import { QuestionForm } from "../../components/QuestionForm";

const createCardAction = async (_prevValue, formData) => {
    try {
        await delay();

        const newQuestion = Object.fromEntries(formData);
        const resources = formData.get("resources").trim();
        const shouldClearForm = formData.get("shouldClearForm");

        const response = await fetch(`${API_URL}/react`, {
            method: "POST",
            body: JSON.stringify({
                question: newQuestion.question,
                answer: newQuestion.answer,
                description: newQuestion.description,
                resources: resources.length ? resources.split(",") : [],
                level: Number(newQuestion.level),
                completed: false,
                editDate: undefined,
            }),
        });

        if (!response.ok) {
            throw new Error(response.statusText);
        }

        const data = await response.json();
        toast.success("New question is added successfully");

        return shouldClearForm ? {} : data;
    } catch (err) {
        toast.error(err.message);
        return {};
    }
};

export const AddQuestionPage = () => {
    const [form, formAction, isPending] = useActionState(createCardAction, { shouldClearForm: true });

    return (
        <>
            {isPending && <Loader />}

            <h1 className={cls.formTitle}>add new question</h1>

            <div className={cls.formContainer}>
                <QuestionForm
                    action={formAction}
                    state={form}
                    isPending={isPending}
                    submitButtonTitle="add question"
                    showClearFormCheckbox={true}
                />
            </div>
        </>
    );
};

export default AddQuestionPage;
