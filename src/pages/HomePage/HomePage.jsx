import { useEffect, useState } from "react";
import { QuestionCardList } from "../../components/QuestionCardList/";
import { Loader } from "../../components/Loader/";
import { useFetch } from "../../hooks/useFetch";

export const HomePage = () => {
    const [questions, setQuestions] = useState([]);

    const [getQuestions, isLoading, error] = useFetch();

    useEffect(() => {
        getQuestions("react")
            .then((result) => {
                setQuestions(result);
            })
            .catch(() => {});
    }, []);

    return (
        <>
            {isLoading && <Loader />}
            {error && <p>{error}</p>}
            <QuestionCardList questions={questions} />
        </>
    );
};
