import cls from "./HomePage.module.css";
import { useEffect, useState } from "react";
import { QuestionCardList } from "../../components/QuestionCardList/";
import { Loader } from "../../components/Loader/";
import { useFetch } from "../../hooks/useFetch";
import { SearchInput } from "../../components/SearchInput/";

export const HomePage = () => {
    const [questions, setQuestions] = useState([]);
    const [searchValue, setSearchValue] = useState("");

    const [getQuestions, isLoading, error] = useFetch();

    useEffect(() => {
        getQuestions("react")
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
            <div className={cls.controlsContainer}>
                <SearchInput value={searchValue} onChange={onSearchChangeHandler} />
            </div>

            {isLoading && <Loader />}
            {error && <p>{error}</p>}
            <QuestionCardList questions={questions} />
        </>
    );
};
