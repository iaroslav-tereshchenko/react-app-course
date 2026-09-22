import { useState } from "react";
import { delay } from "../helpers/delay";
import { API_URL } from "../constants";

export const useFetch = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const getQuestions = async (path) => {
        try {
            setIsLoading(true);
            await delay();
            const response = await fetch(`${API_URL}/${path}`);
            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }
            return await response.json();
        } catch (err) {
            console.log(err.message);
            setError(err.message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    return [getQuestions, isLoading, error];
};
