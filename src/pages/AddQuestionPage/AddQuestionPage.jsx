import { Button } from "../../components/Button";
import cls from "./AddQuestionPage.module.css";

export const AddQuestionPage = () => {
    return (
        <>
            <h1 className={cls.formTitle}>add new question</h1>

            <div className={cls.formContainer}>
                <form action="" className={cls.form}>
                    <div className={cls.formControl}>
                        <label htmlFor="questionId">question:</label>
                        <textarea
                            defaultValue="default value"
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
                            defaultValue="default value"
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
                            defaultValue="default value"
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
                            defaultValue="default value"
                            id="resourcesId"
                            name="resources"
                            rows={2}
                            cols={30}
                            placeholder="please enter resources separated by comma"
                            required
                        ></textarea>
                    </div>

                    <div className={cls.formControl}>
                        <label htmlFor="levelId">level:</label>
                        <select name="level" id="levelId" defaultValue={"defaultValue"}>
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
                            defaultValue={true}
                        />
                        <span>clear form after submitting?</span>
                    </label>

                    <Button>add question</Button>
                </form>
            </div>
        </>
    );
};
