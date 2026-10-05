import { useParams } from "react-router-dom";
import { useEffect, useEffectEvent, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { API_URL } from "../../constants/global.constants";
import { Loader } from "../../components/Loader";
import { EditQuestion } from "./EditQuestion";
import type { IQuestionCard } from "../../types/global.types";
import { toast } from "react-toastify";

export const EditQuestionPage = () => {
    const { id } = useParams();
    const [question, setQuestion] = useState<IQuestionCard | null>(null);

    const [fetchQuestion, isQuestionFetching] = useFetch(async () => {
        try {
            const response = await fetch(`${API_URL}/react/${id}`);

            if (!response.ok) {
                throw new Error(response.statusText);
            }
            const data = await response.json();
            setQuestion(data);
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Something went wrong");
        }
    });

    const onMount = useEffectEvent(() => {
        fetchQuestion();
    });

    useEffect(() => {
        onMount();
    }, []);

    return (
        <>
            {isQuestionFetching && <Loader />}
            {question && <EditQuestion initialState={question} />}
        </>
    );
};

export default EditQuestionPage;
