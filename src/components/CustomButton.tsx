type Props = {
    label: string;
    aoClicar: () => void;
}

export const CustomButton = ({ label, aoClicar }: Props) => {
    return (
        <button onClick={aoClicar} className="p-3 w-32 flex justify-center items-center bg-blue-300 text-white rounded-md">
            { label }
        </button>
    );
}