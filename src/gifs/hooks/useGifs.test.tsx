import { act, renderHook } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { useGifs } from "./useGifs";
import * as gifActions from "../actions/get-gifs-by-query.action";



describe('useGifs', () => {
    test('should return default values and methods', () => {
        const {result} = renderHook(() => useGifs());
        expect(result.current.gifs.length).toBe(0);
        expect(result.current.previousSearches.length).toBe(0);
        expect(typeof result.current.handleSearch).toBe('function');
        expect(typeof result.current.handleTermClicked).toBe('function');
    });

    test('should return a list of gifs', async() => {
        const {result} = renderHook(() => useGifs())
        await act( async () => {
           await result.current.handleSearch('One Punch');
        })
     
        expect(result.current.gifs.length).toBe(10);
    });

    test('should return a list of gifs when handleTermClicked is called', async() => {
        const {result} = renderHook(() => useGifs())
        await act( async () => {
           await result.current.handleTermClicked('One Punch');
        })

        expect(result.current.gifs.length).toBe(10);
    });

    test('should return a list of gifs from cache', async () => {
        const {result} = renderHook(() => useGifs())
        await act( async () => {
           await result.current.handleTermClicked('One Punch');
        })
        expect(result.current.gifs.length).toBe(10);

        vi.spyOn(gifActions, 'getGifsByQuery')
        .mockRejectedValue(new Error('Mocked error'));

        expect(result.current.gifs.length).toBe(10);
    });

    test('should not return gifs more than eith previous searches', async () => {
        const {result} = renderHook(() => useGifs())

        vi.spyOn(gifActions, 'getGifsByQuery').mockResolvedValue([]);

        await act(async () => {
            await result.current.handleSearch('goku1');
            await result.current.handleSearch('goku2');
            await result.current.handleSearch('goku3');
            await result.current.handleSearch('goku4');
            await result.current.handleSearch('goku5');
            await result.current.handleSearch('goku6');
            await result.current.handleSearch('goku7');
            await result.current.handleSearch('goku8');
            await result.current.handleSearch('goku9');
        });

        expect(result.current.previousSearches.length).toBe(8);
        expect(result.current.previousSearches).toStrictEqual([
            'goku9',
            'goku8',
            'goku7',
            'goku6',
            'goku5',
            'goku4',
            'goku3',
            'goku2',
        ])

    });
})