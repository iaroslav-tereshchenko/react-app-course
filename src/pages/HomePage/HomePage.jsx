import { useEffect, useState } from "react";
import { QuestionCardList } from "../../components/QuestionCardList/";
import { Loader } from "../../components/Loader/";
import { useFetch } from "../../hooks/useFetch";

export const HomePage = () => {
    const [questions, setQuestions] = useState([]);
    const [searchValue, setSearchValue] = useState("");

    const [getQuestions, isLoading, error] = useFetch();

    useEffect(() => {
        getQuestions("react1")
            .then((result) => {
                setQuestions(result);
            })
            .catch(() => {});
    }, []);

    const onSearchChangeHandler = (e) => {
        setSearchValue(e.target.value);
    };

    return (
        <>
            <input type="text" value={searchValue} onChange={onSearchChangeHandler}></input>
            {isLoading && <Loader />}
            {error && <p>{error}</p>}
            <QuestionCardList questions={questions} />
        </>
    );
};
