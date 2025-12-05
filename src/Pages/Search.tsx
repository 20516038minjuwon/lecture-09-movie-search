import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import styled from "styled-components";

type Movie ={
    Title: string;
    Year: string;
    imdbID: string;
    Type:string;
    Poster?:string;
}

type ApiResponse ={
    Search:Movie[];
}
const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 30px;
    padding: 30px;
`;
const Result =styled.h3`
    font-size: 25px;
    font-weight: bold;
    font-style: oblique;
`;
const Wrapper=styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
`;
const SearchInput = styled(Link)`
    display: flex;
    flex-direction: column;
    gap: 30px;
    border-radius: 10px;
    border: 1px solid #ccc;
    box-shadow: 0 10px 20px 0 rgba(0,0,0,0.5);
    width: 300px;
    height: 300px;
    padding: 15px;
    text-decoration: none;
    color: #333;
`;
const Img=styled.img`
    width: 100px;
    height: 150px;
`;
const Title = styled.div`
    font-weight: bold;
    font-size: 20px;
`;
const Short =styled.div`
    font-size: 15px;
`;
function Search() {
    const [params] = useSearchParams()
    const [list, setList] = useState<Movie[]>([]);
    const keyword=params.get("keyword" )|| "";


    useEffect(() => {
        if(!keyword) return;
        fetch(`https://www.omdbapi.com/?apikey=6a0a8eb4&s=${keyword}`)
            .then(res => res.json())
            .then((data:ApiResponse)=>{
                setList(data.Search);
            })
    },[])
    return<Container>
        <Result>검색 결과 🎥</Result>
        <Wrapper>
            {list.map((item,index)=>{
                return <SearchInput to={`/detail/${item.imdbID}`} key={index}>
                    <Img src={item.Poster} alt={item.Title}/>
                    <Title>{item.Title}</Title>
                    <Short>{item.Year}</Short>
                    <Short>{item.Type}</Short>
                </SearchInput>
            })}
        </Wrapper>
    </Container>
}
export default Search;