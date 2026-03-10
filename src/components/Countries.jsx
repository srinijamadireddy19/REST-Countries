import React, { useEffect, useState } from "react";

export default function Countries({ search }) {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,capital,continents,cca3")
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.log(err));
  }, []);

  const filteredCountries = countries.filter((country) => {
    const nameMatch = (country.name?.common || "")
      .toLowerCase()
      .includes(search.name.toLowerCase());

    const capitalMatch = (country.capital?.[0] || "")
      .toLowerCase()
      .includes(search.capital.toLowerCase());

    const continentMatch = (country.continents?.[0] || "")
    .toLowerCase()
    .includes(search.continent.toLowerCase());

    const codeMatch = (country.cca3 || "")
      .toLowerCase()
      .includes(search.code.toLowerCase());

    return nameMatch && capitalMatch && continentMatch && codeMatch;
  });

  return (
    <div className="countries">
      <table border="1">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Capital</th>
            <th>Continent</th>
          </tr>
        </thead>

        <tbody>
          {filteredCountries.map((country) => (
            <tr key={country.cca3}>
              <td>{country.cca3}</td>
              <td>{country.name?.common || "NA"}</td>
              <td>{country.capital?.[0] || "NA"}</td>
              <td>{country.continents }</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}