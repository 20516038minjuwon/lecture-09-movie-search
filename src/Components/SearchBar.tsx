import { useState } from "react";
import { useNavigate } from "react-router";
import styled from "styled-components";

const Form = styled.form`
    display: flex;
    gap: 20px;
`;
const Input = styled.input`
    padding: 5px 15px;
    border-radius: 8px;
    border: 1px solid #ccc;
    width: 300px;
`;
const Btn = styled.button`
    padding: 10px 15px;
    border-radius: 8px;
    border: none;
    color: #fff;
    background-color: red;
`;
function SearchBar() {
    const [setting, setSetting] = useState("");
    const movie = useNavigate();
    return (
        <Form onSubmit={(e)=>{
            e.preventDefault();
            movie(`/search?keyword=${setting}`);
        }}>
            <Input
                placeholder="Search movies..."
                onChange={(e) => setSetting(e.target.value)}
            />
            <Btn>Search</Btn>
        </Form>
    );
}
export default SearchBar;
