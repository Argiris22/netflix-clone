import React from "react";
import Banner from "../Components/Banner";
import "../Assets/Styles/HomeScreen.css";
import Nav from "../Components/Nav";
import requests from "../APIs/Requests";
import Row from "../Components/Row";


function HomeScreen() {
  // (1) variable declaration
  // (2) useEffects
  // (3) Functions
  return (
    <div className="homeScreen">
      <Nav />

      <Banner />

      <Row
        title="Netflix Originals"
        fetchUrl={requests.fetchNetflixOriginals}
        isLargeRow
      />

      <Row title="Trending Now" fetchUrl={requests.fetchTrending} />
      <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
      <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
      <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
      <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
      <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />
      <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
      <Row title="test" fetchUrl={requests.fetchActionMovies} />
    </div>
  );
}

export default HomeScreen;
