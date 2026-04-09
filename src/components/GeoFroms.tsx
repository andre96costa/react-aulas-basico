import { Circle } from "./Circle";
import { Square } from "./Square";

const GeoForms = () => {
    return (
        <div className="flex gap-2 border-2 p-2 border-black">
            <Square />
            <Circle />
        </div>
    );
}

export default GeoForms;