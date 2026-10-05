import { useState } from "react";
import { delay } from "../helpers/delay";
import { toast } from "react-toastify";

export const useFetch = <TArgs extends unknown[]>(
    callback: (...args: TArgs) => Promise<void>,
): [(...args: TArgs) => Promise<void>, boolean, string] => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const execute = async (...args: TArgs) => {
        try {
            setIsLoading(true);
            setError("");
            await delay();
            await callback(...args);
        } catch (err) {
            const message = err instanceof Error ? err.message : "Something went wrong";
            setError(message);
            toast.error(message);
        } finally {
            setIsLoading(false);
        }
    };

    return [execute, isLoading, error];
};
