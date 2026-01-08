import { useEffect, useState, type KeyboardEvent } from "react";

interface Props {
    placeholder?: string;
    onQuery: (query:string)=> void;
}

export const SearchBar = ({ placeholder = 'Buscar', onQuery }: Props) => {

  const [query, setQuery] = useState('');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
        
        onQuery(query);
     }, 700)

    
    return () => {
        clearTimeout(timeoutId);
    };

  }, [query, onQuery])

  const handleSearch =() => {
   
    onQuery(query);
    setQuery('');
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if(event.key === 'Enter') {
      handleSearch();
    }
};
  return (
        <div className="search-container">
            
            <input 
            value={query}
            onChange={(event)=> setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            type="text" placeholder={placeholder} />
            <button onClick={handleSearch}>Buscar</button>
        </div>
  )
}
