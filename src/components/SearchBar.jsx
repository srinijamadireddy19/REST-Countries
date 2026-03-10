import React, { useEffect } from "react";

export default function SearchBar({search, setSearch}) {
    const handleChange = (e) => {
        setSearch({
            ...search,
            [e.target.name]: e.target.value
        });
    };
    return (
        <>
        <div className="search-container">
        <input name="name" value={search.name} onChange={handleChange} type="text" id="country-name" placeholder="Enter country name"/>

        <input name="code" value={search.code} onChange={handleChange} type="text" id="country-code" placeholder="Enter country code"/>

        <input name="continent" value={search.continent} onChange={handleChange} type="text" id="country-continent" placeholder="Enter country continent"/>

        <input name="capital" value={search.capital} onChange={handleChange} type="text" id="country-captial" placeholder="Enter country captial"/>
        </div>
        </>
    )

}