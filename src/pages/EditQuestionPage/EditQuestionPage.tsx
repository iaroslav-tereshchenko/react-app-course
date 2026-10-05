import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { API_URL } from "../../constants/global.constants";
import { Loader } from "../../components/Loader";
import { EditQuestion } from "./EditQuestion";
import type { IQuestionCard } from "../../types/global.types";

export const EditQuestionPage = () => {
    const { id } = useParams();
    const [question, setQuestion] = useState<IQuestionCard | null>(null);

    const [fetchQuestion, isQuestionFetching] = useFetch(async () => {
        const response = await fetch(`${API_URL}/react/${id}`);
        const data = await response.json();

        setQuestion(data);
    });

    useEffect(() => {
        fetchQuestion();
    }, []);

    return (
        <>
            {isQuestionFetching && <Loader />}
            {question && <EditQuestion initialState={question} />}
        </>
    );
};

export default EditQuestionPage;
