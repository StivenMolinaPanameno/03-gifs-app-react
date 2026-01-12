import { describe, expect, test } from "vitest";
import { useCounter } from "./useCounter";
import { act, renderHook } from "@testing-library/react";

describe('CustomHeader', () => {

    // Aquí van las pruebas para el componente CustomHeader
    test('should initialize with default value of 10', () => {
        const {result} = renderHook(() => useCounter());
        expect(result.current.counter).toBe(10);
    });

    test('should initialize with default value of 20', () => {
        const initialValue = 20;
        const {result} = renderHook(() => useCounter(initialValue));
        expect(result.current.counter).toBe(initialValue);
    });

    test('should increment counter by 1 when handleAdd is called', () => {
        const {result} = renderHook(() => useCounter());
        act(() => {
            result.current.handleAdd();
        })
        expect(result.current.counter).toBe(11);
    });

    test('should decrement counter by 1 when handleSubtract is called', () => {
        const {result} = renderHook(() => useCounter());
        act(() => {
            result.current.handleSubtract();
        })
        expect(result.current.counter).toBe(9);
    });

    test('should reset counter to initial value when handleReset is called', () => {
        const initialValue = 15;
        const {result} = renderHook(() => useCounter(initialValue));    
        act(() => {
            result.current.handleAdd();
            result.current.handleAdd();
            result.current.handleReset();
        })
        expect(result.current.counter).toBe(initialValue);
    });
});