import { useState } from "react";
import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"
import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query.action";
import type { Gif } from "./gifs/interfaces/gif.interface";



export const GifsApp = () => {

  const [previousSearches, setPreviousSearches] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);

  const handleTermClicked =(term:string) => {
    console.log({term});
  }

  const handleSearch = async (query:string) => {
      query = query.trim().toLowerCase();
      if(query.trim().length === 0) return;
      if(previousSearches.includes(query)) return;
      setPreviousSearches((prevSearches:string[]) => [query, ...prevSearches.slice(0, 7)]);
      const gifs = await getGifsByQuery(query);
      setGifs(gifs);
  }

  return (
    <>
        {/* Header */}
        <CustomHeader title="Buscador de Gifs" description="Descubre y comparte el Gif perfecto"/>
        {/* Search */}
        <SearchBar onQuery={handleSearch}  placeholder="Buscar gifs"/>
        {/* Busquedas previas */}
        <PreviousSearches onLabelClicked={handleTermClicked} searches={previousSearches}/>

        {/* Gifs */}
        <GifList gifs={gifs}/>
    </>
  )
}
