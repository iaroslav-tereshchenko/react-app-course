import { useState } from "react";
import { delay } from "../helpers/delay";
import { toast } from "react-toastify";

export const useFetch = (callback) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const execute = async (arg) => {
        try {
            setIsLoading(true);
            setError("");
            await delay();
            return await callback(arg);
        } catch (err) {
            setError(err.message);
            toast.error(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return [execute, isLoading, error];
};
