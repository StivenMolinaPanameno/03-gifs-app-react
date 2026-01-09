
import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"

import { useGifs } from "./gifs/hooks/useGifs";



export const GifsApp = () => {

  const { previousSearches, gifs, handleTermClicked, handleSearch } = useGifs();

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
