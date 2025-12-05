import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import styled from "styled-components";

type MovieItem = {
    Title: string,
    Year: string,
    Genre: string,
    Poster: string,
    Country: string,
    Rating:{
        Value:string
    }
}

const Container = styled.div`
    display: flex;
    flex-direction: column;
    width: 40%;
    height: 60%;
    padding: 30px;
    margin: 30px;
    border-radius: 10px;
    border: 1px solid #ccc;
    background-color: peachpuff;
`;
const Img = styled.img`
    width: 150px;
    height: 200px;
`;
const Btn = styled.button`
    margin: 30px;
    padding: 15px 20px;
    border-radius: 8px;
    border: none;
    background-color: peachpuff;

    &:hover {
        background-color: #fac394;
    }
`;

function Detail() {
    const navigate = useNavigate();
    const [movie, setMovie] = useState< MovieItem | null>(null);
    const{id}=useParams();

    useEffect(() => {
       fetch(`https://www.omdbapi.com/?apikey=6a0a8eb4&i=${id}&plot=full`)
           .then(res => res.json())
           .then((data:MovieItem)=>{
               setMovie(data)
           })
    },[])

    if(!movie){
        return <div>Loading...</div>
    }
    return<>
        <Container>
            <Img src={movie.Poster} alt="Poster image" />
            <div>{movie.Title}</div>
            <div>{movie.Year}</div>
            <div>{movie.Genre}</div>
            <div>{movie.Country}</div>
            <div>{movie.Rating?.Value}</div>
        </Container>
        <Btn onClick={()=> {navigate(-1)}}>BACK</Btn>
    </>
}
export default Detail;