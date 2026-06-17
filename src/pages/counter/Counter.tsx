import { Button } from "@/components/ui/button";
import { decrement, increment } from "@/redux/Feature/Counter/counterSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

const Counter = () => {
    const appDispatch = useAppDispatch();
    const counter = useAppSelector((state) => state.counter.value);
    console.log(counter);
    const handleIncrement = (value: number) => {
        appDispatch(increment(value));
    }

    const handleDecrement = (value: number) => {
        appDispatch(decrement(value));
    }
    return (
        <div>
            <h1 className="text-xl text-center py-10">Redux Counter state shown here</h1>
            <div className="max-w-xl mx-auto flex gap-4">
                
                    <Button onClick={() => handleIncrement(1)} variant="outline">+</Button>
                    <span className="text-2xl">{counter}</span>
                    <Button onClick={() => handleDecrement(1)} variant="outline">-</Button>
                
            </div>
        </div>
    );
};

export default Counter;