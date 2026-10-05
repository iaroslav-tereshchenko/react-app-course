import type { FC } from "react";
import type { IQuestionCardState } from "../../types/global.types";
import { Button } from "../Button";
import cls from "./QuestionForm.module.css";

interface IQuestionFromProps {
    cardState: Partial<IQuestionCardState>;
    isPending: boolean;
    submitButtonTitle: string;
    action: (formData: FormData) => void;
    showClearFormCheckbox?: boolean;
}

export const QuestionForm: FC<IQuestionFromProps> = ({
    action,
    cardState,
    isPending,
    submitButtonTitle,
    showClearFormCheckbox = false,
}) => {
    return (
        <form action={action} className={cls.form}>
            <input type="checkbox" name="completed" defaultChecked={cardState.completed} hidden />

            <div className={cls.formControl}>
                <label htmlFor="questionId">question:</label>
                <textarea
                    defaultValue={cardState.question}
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
                    defaultValue={cardState.answer}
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
                    defaultValue={cardState.description}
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
                    defaultValue={cardState.resources}
                    id="resourcesId"
                    name="resources"
                    rows={2}
                    cols={30}
                    placeholder="please enter resources separated by comma"
                ></textarea>
            </div>

            <div className={cls.formControl}>
                <label htmlFor="levelId">level:</label>
                <select name="level" id="levelId" defaultValue={cardState.level ?? ""} key={cardState.level ?? ""} required>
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
                        defaultChecked={cardState.shouldClearForm}
                    />
                    <span>clear form after submitting?</span>
                </label>
            )}

            <Button isDisabled={isPending}>{submitButtonTitle}</Button>
        </form>
    );
};
