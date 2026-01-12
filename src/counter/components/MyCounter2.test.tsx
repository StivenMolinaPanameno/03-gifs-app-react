import { describe, expect, test, vi } from "vitest";

// import { useCounter } from "../hooks/useCounter"
import { fireEvent, render, screen } from "@testing-library/react";
import { MyCounterApp } from "./MyCounterApp";

const handleAddMock = vi.fn();
const handleSubstractMock = vi.fn();
const handleResetMock = vi.fn();

vi.mock("../hooks/useCounter", () => ({
    useCounter: () => ({
        counter: 20,
        handleAdd: handleAddMock,
        handleSubstract: handleSubstractMock,
        handleReset: handleResetMock,
    })
}));

describe('MyCounterApp', () => {
    test('should render the component', () => {
        render(<MyCounterApp />);
         
        expect(screen.getByRole('heading', {level: 1}).innerHTML).toContain(`Counter: 20`);
        expect(screen.getByRole('button', {name: '+1'})).toBeTruthy();
        expect(screen.getByRole('button', {name: '-1'})).toBeTruthy();
        expect(screen.getByRole('button', {name: 'Reset'})).toBeTruthy();
    });

    test('should call handleAdd when +1 button is clicked', () => {
        render(<MyCounterApp />);

        const button = screen.getByRole('button', {name: '+1'});

        fireEvent.click(button);
        expect(handleAddMock).toHaveBeenCalled();
        expect(handleAddMock).toHaveBeenCalledTimes(1);
        expect(handleSubstractMock).not.toHaveBeenCalled();
        expect(handleResetMock).not.toHaveBeenCalled();

    });
});