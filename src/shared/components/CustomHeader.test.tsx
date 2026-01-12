import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { CustomHeader } from "./CustomHeader";

describe('CustomHeader', () => {
    const title = "My Custom Title";
    test('should render the title corectly', () => {
        const title = "My Custom Title";
        render(<CustomHeader title={title} />);
        
        expect(screen.getByRole('heading', {level: 1}).innerHTML).toBe(title);
    });

    test('should render the description correctly', () => {
        
        const description = "My Custom Description";
        const {container} = render(<CustomHeader title={title} description={description} />);
        const p = container.querySelector('p');
        expect(p).toBeDefined();
        expect(p?.innerHTML).toBe(description);
    });

    test('should no render descriptino when not provided', () => {
        const title = "My Custom Title";
        const {container} = render(<CustomHeader title={title} />);
        const p = container.querySelector('p');
        expect(p).toBeNull();
        expect(p?.innerHTML).not.toBeDefined();
    })
});

