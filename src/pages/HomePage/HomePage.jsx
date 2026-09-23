import cls from "./HomePage.module.css";
import { useEffect, useMemo, useState } from "react";
import { QuestionCardList } from "../../components/QuestionCardList/";
import { Loader } from "../../components/Loader/";
import { useFetch } from "../../hooks/useFetch";
import { SearchInput } from "../../components/SearchInput/";

export const HomePage = () => {
    const [questions, setQuestions] = useState([]);
    const [searchValue, setSearchValue] = useState("");
    const [sortSelectValue, setSortSelectValue] = useState("");

    const [getQuestions, isLoading, error] = useFetch();

    useEffect(() => {
        getQuestions(`react${sortSelectValue}`)
            .then((result) => {
                setQuestions(result);
            })
            .catch(() => {});
    }, [sortSelectValue]);

    const onSearchChangeHandler = (e) => {
        setSearchValue(e.target.value);
    };

    const onSortSelectChangeHandler = (e) => {
        setSortSelectValue(e.target.value);
    };

    const filteredQuestions = useMemo(() => {
        return questions.filter((d) => d.question.toLowerCase().includes(searchValue.trim().toLowerCase()));
    }, [questions, searchValue]);

    return (
        <>
            <div className={cls.controlsContainer}>
                <SearchInput value={searchValue} onChange={onSearchChangeHandler} />

                <select value={sortSelectValue} onChange={onSortSelectChangeHandler} className={cls.select}>
                    <option value="">sort by</option>
                    <hr />
                    <option value="?_sort=-level">level desc</option>
                    <option value="?_sort=level">level asc</option>
                    <option value="?_sort=-completed">completed desc</option>
                    <option value="?_sort=completed">completed asc</option>
                </select>
            </div>

            {isLoading && <Loader />}
            {error && <p>{error}</p>}
            {filteredQuestions.length === 0 && <p className={cls.noCardsInfo}> No questions found ..</p>}

            <QuestionCardList questions={filteredQuestions} />
        </>
    );
};
