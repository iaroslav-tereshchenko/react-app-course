import { Button } from "../Button";
import cls from "./QuestionForm.module.css";

export const QuestionForm = ({ action, state, isPending, submitButtonTitle, showClearFormCheckbox = false }) => {
    return (
        <form action={action} className={cls.form}>
            <input type="checkbox" name="completed" defaultChecked={state.completed} hidden />

            <div className={cls.formControl}>
                <label htmlFor="questionId">question:</label>
                <textarea
                    defaultValue={state.question}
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
                    defaultValue={state.answer}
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
                    defaultValue={state.description}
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
                    defaultValue={state.resources}
                    id="resourcesId"
                    name="resources"
                    rows={2}
                    cols={30}
                    placeholder="please enter resources separated by comma"
                ></textarea>
            </div>

            <div className={cls.formControl}>
                <label htmlFor="levelId">level:</label>
                <select name="level" id="levelId" defaultValue={state.level ?? ""} key={state.level ?? ""} required>
                    <option value="" disabled>
                        choose difficulty
                    </option>
                    <hr />
                    <option value="1">1 - easy</option>
                    <option value="2">2 - medium</option>
                    <option value="3">3 - hard</option>
                </select>
            </div>

            {showClearFormCheckbox && (
                <label htmlFor="checkboxId" className={cls.shouldClearFormControl}>
                    <input
                        className={cls.checkbox}
                        type="checkbox"
                        name="shouldClearForm"
                        id="checkboxId"
                        defaultChecked={state.shouldClearForm}
                    />
                    <span>clear form after submitting?</span>
                </label>
            )}

            <Button isDisabled={isPending}>{submitButtonTitle}</Button>
        </form>
    );
};
