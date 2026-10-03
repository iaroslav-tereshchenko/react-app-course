import { useState } from "react";
import { delay } from "../helpers/delay";
import { toast } from "react-toastify";

export const useFetch = (callback: (...args: any[]) => void): [(...args: any[]) => Promise<void>, boolean, string] => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const execute = async (...args: any[]) => {
        try {
            setIsLoading(true);
            setError("");
            await delay();
            return await callback(...args);
        } catch (err: any) {
            setError(err?.message);
            toast.error(err?.message);
        } finally {
            setIsLoading(false);
        }
    };

    return [execute, isLoading, error];
};
