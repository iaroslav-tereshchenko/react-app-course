import cls from "./HomePage.module.css";
import { useEffect, useEffectEvent, useMemo, useRef, useState, type ChangeEvent, type MouseEvent } from "react";
import { QuestionCardList } from "../../components/QuestionCardList";
import { Loader } from "../../components/Loader";
import { useFetch } from "../../hooks/useFetch";
import { SearchInput } from "../../components/SearchInput";
import { Button } from "../../components/Button";
import { API_URL } from "../../constants/global.constants";
import type { IQuestionCard, IQuestionCardData } from "../../types/global.types";
const DEFAULT_PER_PAGE = 10;

export const HomePage = () => {
    const [questions, setQuestions] = useState<IQuestionCardData | null>(null);
    const [searchParams, setSearchParams] = useState<string>(`?_page=1&_per_page=${DEFAULT_PER_PAGE}`);
    const [searchValue, setSearchValue] = useState<string>("");
    const [sortSelectValue, setSortSelectValue] = useState<string>("");
    const [countSelectValue, setCountSelectValue] = useState<string>(String(DEFAULT_PER_PAGE));

    const controlsContainerRef = useRef<HTMLDivElement | null>(null);

    const [getQuestions, isLoading, error] = useFetch(async (path: string) => {
        const response = await fetch(`${API_URL}/${path}`);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const result: IQuestionCardData = await response.json();
        setQuestions(result);
    });

    const activePageNumber = questions?.next ? questions.next - 1 : questions?.pages;

    const onMount = useEffectEvent(() => {
        getQuestions(`react${searchParams}`);
    });

    useEffect(() => {
        onMount();
    }, [searchParams]);

    const filteredQuestions = useMemo((): IQuestionCard[] => {
        if (questions?.data) {
            if (searchValue.trim()) {
                return questions.data.filter((d) => d.question.toLowerCase().includes(searchValue.trim().toLowerCase()));
            } else {
                return questions.data;
            }
        }
        return [];
    }, [questions, searchValue]);

    const pagination = useMemo(() => {
        const pagesCount = questions?.pages || 0;

        return Array(pagesCount)
            .fill(0)
            .map((_, index) => index + 1);
    }, [questions]);

    const onSearchChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
    };

    const onSortSelectChangeHandler = (e: ChangeEvent<HTMLSelectElement>) => {
        setSortSelectValue(e.target.value);
        setSearchParams(`?_page=1&_per_page=${countSelectValue}&${e.target.value}`);
    };

    const onCountSelectChangeHandler = (e: ChangeEvent<HTMLSelectElement>) => {
        setCountSelectValue(e.target.value);
        setSearchParams(`?_page=1&_per_page=${e.target.value}&${sortSelectValue}`);
    };

    const paginationHandler = (e: MouseEvent<HTMLDivElement>) => {
        if (e.target instanceof HTMLButtonElement) {
            setSearchParams(`?_page=${e.target.textContent}&_per_page=${countSelectValue}&${sortSelectValue}`);
            controlsContainerRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <div className={cls.controlsContainer} ref={controlsContainerRef}>
                <SearchInput value={searchValue} onChange={onSearchChangeHandler} />

                <select value={sortSelectValue} onChange={onSortSelectChangeHandler} className={cls.select}>
                    <option value="">sort by</option>
                    <hr />
                    <option value="_sort=-level">level desc</option>
                    <option value="_sort=level">level asc</option>
                    <option value="_sort=-completed">completed desc</option>
                    <option value="_sort=completed">completed asc</option>
                </select>

                <select value={countSelectValue} onChange={onCountSelectChangeHandler} className={cls.select}>
                    <option value="" disabled>
                        count
                    </option>
                    <hr />
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="40">40</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                </select>
            </div>

            {isLoading && <Loader />}
            {error && <p>{error}</p>}

            <QuestionCardList cards={filteredQuestions} />

            {questions && filteredQuestions.length === 0 && !isLoading ? (
                <p className={cls.noCardsInfo}> No questions found ..</p>
            ) : (
                pagination.length > 1 && (
                    <div className={cls.paginationContainer} onClick={paginationHandler}>
                        {pagination.map((value) => {
                            return (
                                <Button key={value} isActive={value === activePageNumber}>
                                    {value}
                                </Button>
                            );
                        })}
                    </div>
                )
            )}
        </>
    );
};
