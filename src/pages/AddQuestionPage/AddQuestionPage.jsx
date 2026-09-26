import { useActionState } from "react";
import { Button } from "../../components/Button";
import { Loader } from "../../components/Loader";
import cls from "./AddQuestionPage.module.css";
import { toast } from "react-toastify";
import { delay } from "../../helpers/delay";
import { API_URL } from "../../constants";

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
                <form action={formAction} className={cls.form}>
                    <div className={cls.formControl}>
                        <label htmlFor="questionId">question:</label>
                        <textarea
                            defaultValue={form.question}
                            id="questionId"
                            name="question"
                            rows={2}
                            cols={30}
                            placeholder="please enter a question"
                            required
                        ></textarea>
                    </div>
                    <div className={cls.formControl}>
                        <label htmlFor="answerId">short answer:</label>
                        <textarea
                            defaultValue={form.answer}
                            id="answerId"
                            name="answer"
                            rows={2}
                            cols={30}
                            placeholder="please enter a short answer"
                            required
                        ></textarea>
                    </div>
                    <div className={cls.formControl}>
                        <label htmlFor="descriptionId">description:</label>
                        <textarea
                            defaultValue={form.description}
                            id="descriptionId"
                            name="description"
                            rows={5}
                            cols={30}
                            placeholder="please enter a full description"
                            required
                        ></textarea>
                    </div>
                    <div className={cls.formControl}>
                        <label htmlFor="resourcesId">resources:</label>
                        <textarea
                            defaultValue={form.resources}
                            id="resourcesId"
                            name="resources"
                            rows={2}
                            cols={30}
                            placeholder="please enter resources separated by comma"
                        ></textarea>
                    </div>

                    <div className={cls.formControl}>
                        <label htmlFor="levelId">level:</label>
                        <select name="level" id="levelId" defaultValue={form.level ?? ""} key={form.level ?? ""} required>
                            <option value="" disabled>
                                choose difficulty
                            </option>
                            <hr />
                            <option value="1">1 - easy</option>
                            <option value="2">2 - medium</option>
                            <option value="3">3 - hard</option>
                        </select>
                    </div>

                    <label htmlFor="checkboxId" className={cls.shouldClearFormControl}>
                        <input
                            className={cls.checkbox}
                            type="checkbox"
                            name="shouldClearForm"
                            id="checkboxId"
                            defaultChecked={form.shouldClearForm}
                        />
                        <span>clear form after submitting?</span>
                    </label>

                    <Button isDisabled={isPending}>add question</Button>
                </form>
            </div>
        </>
    );
};

export default AddQuestionPage;
