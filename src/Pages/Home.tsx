import SearchBar from "../Components/SearchBar.tsx";
import styled from "styled-components";
const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100vw;
    height: 100dvh;
    gap: 40px;
`;
const Title = styled.div`
    font-size: 2.5rem;
    font-style: oblique;
    font-weight: bold;
`;
function Home() {
    return<Container>
        <Title>MOVIE SEARCH🎬</Title>
        <SearchBar/>
    </Container>
}
export default Home;