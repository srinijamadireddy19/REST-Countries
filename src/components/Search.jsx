import React, { useState } from "react";
import SearchBar from '../components/SearchBar';
import Countries from "../components/Countries";


export default function Search() {
    const [search, setSearch] = useState({
        name:"",
        code:"",
        capital:"",
        continent:""
    });

    return (
        <>
            <SearchBar setSearch={setSearch} search={search}/>
            <Countries search={search}/>
        </>
    );
}