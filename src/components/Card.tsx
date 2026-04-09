import { ReactNode } from "react";

type Props = {
    children: ReactNode;
    author?: string
}

export const Card = ( { children, author }: Props) => {

    return (
        <div className="w-96 border-2 border-red-600 p-3 text-3xl italic text-center">
            { children }
            { author && <p className="text-right text-sm">- { author ?? "Autor desconhecido"}</p> }
        </div>
    );
}