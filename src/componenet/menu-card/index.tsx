import { commonBlue } from "@/common/constants";
import { CardItem, StyledContainer } from "./styled";
import { Home, ChartLine, Message, DocSearchTwo } from '@icon-park/react';

const menuListConfig = [
    {
        title: '新房',
        key: 'newHouse',
        icon: <Home theme="outline" size="12" fill={commonBlue} />
    },
    {
        title: '房价趋势',
        key: 'trend',
        icon: <ChartLine theme="outline" size="12" fill={commonBlue} />
    },
    {
        title: '房市新闻',
        key: 'news',
        icon: <Message theme="outline" size="12" fill={commonBlue} />
    },
    {
        title: '购房政策',
        key: 'policy',
        icon: <DocSearchTwo theme="outline" size="12" fill={commonBlue} />

    }
];

const MenuCard = () => {
    return <>
        <StyledContainer>
            {menuListConfig.map((item) => {
                return <CardItem key={item.key}>
                    <div style={{ paddingTop: 2 }}>{item.icon}</div>

                    <span style={{ marginLeft: 4 }}>{item.title}</span>
                </CardItem>;
            })}

        </StyledContainer>

    </>;
};

export default MenuCard;