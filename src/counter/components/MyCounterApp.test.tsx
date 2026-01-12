import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { MyCounterApp } from "./MyCounterApp";

describe('MyCounterApp', () => {
    test('should render the component', ()=> {
        render(<MyCounterApp />);
        
        expect(screen.getByRole('heading', {level: 1}).innerHTML).toContain(`Counter: 10`);
        expect(screen.getByRole('button', {name: '+1'})).toBeTruthy();
        expect(screen.getByRole('button', {name: '-1'})).toBeTruthy();
        expect(screen.getByRole('button', {name: 'Reset'})).toBeTruthy();
    });

    test('should increment the conunter', () => {
        render(<MyCounterApp />);

        const labelH1 = screen.getByRole('heading', {level: 1});
        const btnAdd = screen.getByRole('button', {name: '+1'});

        fireEvent.click(btnAdd);
        expect(labelH1.innerHTML).toContain('Counter: 11');
    });
    test('should decrement the conunter', () => {
        render(<MyCounterApp />);

        const labelH1 = screen.getByRole('heading', {level: 1});
        const btnSubtract = screen.getByRole('button', {name: '-1'});

        fireEvent.click(btnSubtract);
        expect(labelH1.innerHTML).toContain('Counter: 9');
    });
        
});