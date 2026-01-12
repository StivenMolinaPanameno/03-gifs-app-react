import AxiosMockAdapter from "axios-mock-adapter";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { getGifsByQuery } from "./get-gifs-by-query.action";

import { giphyApi } from "../api/giphy.api";
import { giphySearchResponseMock } from '../../../test/mock/giphy.response.data';



describe('getGifsByQuery', () => {

    let mock = new AxiosMockAdapter(giphyApi);

    beforeEach(() => {
        // mock.reset();
        mock = new AxiosMockAdapter(giphyApi);
    });

    // test('should return a list of gifs', async() => {
    //     const gifs = await getGifsByQuery('One Punch');

    //     const [gif1] = gifs;
        
    //     expect(gif1).toEqual({
    //         id: expect.any(String),
    //         title: expect.any(String),
    //         url: expect.any(String),
    //         width: expect.any(Number),
    //         height: expect.any(Number),
    //     });
    //     expect(gifs.length).toBe(10);

    // });

    test('should return a list of gifs', async() => {
        mock.onGet('/search').reply(200, giphySearchResponseMock)

        const gifs = await getGifsByQuery('One Punch');

        expect(gifs.length).toBe(10);
        gifs.forEach((gif) => {
            expect(typeof gif.id).toBe('string');
            expect(typeof gif.title).toBe('string');
            expect(typeof gif.url).toBe('string');
            expect(typeof gif.width).toBe('number');
            expect(typeof gif.height).toBe('number');
        })

    });
    test('should return an empty list of gifs if query is empty', async() => {
        // mock.onGet('/search').reply(200, giphySearchResponseMock)
        mock.restore();

        const gifs = await getGifsByQuery('');

        expect(gifs.length).toBe(0);

    });
    test('should handle error when API returns an error', async() => {
        const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
        mock.onGet('/search').reply(400, {
            message: 'Bad Request'
        });
        const gifs = await getGifsByQuery('One Punch');

        expect(gifs.length).toBe(0);
        expect(consoleErrorSpy).toHaveBeenCalled();
        expect(consoleErrorSpy).toHaveBeenCalledWith('Error fetching gifs:', expect.anything());
    })
})