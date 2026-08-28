import styled from "styled-components";

export const StyledContainer = styled.div`
    display: flex;
    justify-content: space-between;
    margin-top: 8px;
    padding: 0 8px;
    box-sizing: border-box;
`;

export const CardItem = styled.div`
    width: calc((100% - 16px * 3) / 4);
    border-radius: 6px;
    font-size: 14px;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: center;
    box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.2);
    padding: 4px;
`;