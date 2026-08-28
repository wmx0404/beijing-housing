import { StyledSlogan, StyledTitle, StyledTitleContainer } from "./styled";
import { Input } from '@nutui/nutui-react';

const Header = () => {
    return <>
        <StyledTitleContainer>
            <StyledTitle>
                title
            </StyledTitle>

            {/* <Input placeholder="请输入文本" clearable /> */}

        </StyledTitleContainer>

        <StyledSlogan>property</StyledSlogan>


    </>;
};

export default Header;