import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { SearchBar } from "./SearchBar";

describe('SearchBar', () => {
  test('should render searchbar correctly', () => {
    const {container} =  render(<SearchBar onQuery={() => {}}/>);
    expect(container).toMatchSnapshot();
    expect(screen.getByRole('textbox')).toBeDefined();
    expect(screen.getByRole('button')).toBeDefined();
  });

  test('should call onQuery with the correct value after 700ms delay', async () => {
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />)

    const input = screen.getByRole('textbox');
    fireEvent.change(input, {target: {value: 'Test'}});

    await waitFor(() => {
      expect(onQuery).toHaveBeenCalled();
      expect(onQuery).toHaveBeenCalledWith('Test');
    })

  });

  test('should call only once with the last value (debounce)', async () => {
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, {target: {value: 'T'}});
    fireEvent.change(input, {target: {value: 'Te'}});
    fireEvent.change(input, {target: {value: 'Tes'}});
    fireEvent.change(input, {target: {value: 'Test'}});

    await waitFor(() => {
      expect(onQuery).toHaveBeenCalledTimes(1);
      expect(onQuery).toHaveBeenCalledWith('Test');
    });


  });


  test('should call onQuery when button clicked with the input value', async () => {
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, {target: {value: 'Test'}});

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(onQuery).toHaveBeenCalledWith('Test');
    expect(onQuery).toHaveBeenCalledTimes(1);

  });

  test('should the input has the correct placeholder value', () => {
    render(<SearchBar placeholder="Search GIFs" onQuery={() => {}} />);
    const input = screen.getByRole('textbox');
    expect(input.getAttribute('placeholder')).toBe('Search GIFs');
  })
});

