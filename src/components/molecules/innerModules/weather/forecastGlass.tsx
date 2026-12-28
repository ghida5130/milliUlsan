import styled from "styled-components";
import Glass from "../../../atoms/glass/glass";
import { Text } from "../../../../utils/constants/text";
import Image from "../../../atoms/base/Image";

interface ForecastGlassProps {
    title: string;
    data: fetchData[];
}

interface fetchData {
    [key: string]: string;
}

export default function ForecastGlass({ title, data }: ForecastGlassProps): JSX.Element {
    // 예보가 10개보다 적거나 비어 있어도 받은 만큼만 표시
    const forecasts = Array.isArray(data) ? data.filter((item) => item.category === "TMP").slice(0, 10) : [];

    return (
        <>
            <Glass row="2">
                <Area>
                    <Text.S3 style={{ height: "25%" }}>{title}</Text.S3>
                    {forecasts.length === 0 ? (
                        <EmptyArea>
                            <Text.S2>표시할 예보가 없습니다</Text.S2>
                        </EmptyArea>
                    ) : (
                        <ForecastArea>
                            <InnerArea />
                            {forecasts.map(({ fcstDate, fcstTime, fcstValue }) => (
                                <Forecast key={fcstDate + fcstTime}>
                                    <Text.S1 fontWeight="600">
                                        {fcstDate.slice(-2)}일 {fcstTime.slice(0, 2)}시
                                    </Text.S1>
                                    <Image src="/images/themeModeIcon/light.svg" alt="" width="45px"></Image>
                                    <Text.S4 fontWeight="600">{fcstValue}°</Text.S4>
                                </Forecast>
                            ))}
                            <InnerArea />
                        </ForecastArea>
                    )}
                </Area>
            </Glass>
        </>
    );
}

const Area = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    padding: 20px 0;
`;

const ForecastArea = styled.div`
    height: 75%;
    display: flex;
    align-items: center;
    overflow-x: auto;
    overflow-y: hidden;
    width: 100%;
    border-top: 1px solid grey;
    mask-image: linear-gradient(
        to right,
        rgba(0, 0, 0, 0),
        rgba(0, 0, 0, 0) 3%,
        #000 10%,
        #000 80%,
        rgba(0, 0, 0, 0) 97%,
        rgba(0, 0, 0, 0)
    );
    -webkit-mask-image: linear-gradient(
        to right,
        rgba(0, 0, 0, 0),
        rgba(0, 0, 0, 0) 3%,
        #000 10%,
        #000 80%,
        rgba(0, 0, 0, 0) 97%,
        rgba(0, 0, 0, 0)
    );

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`;

const EmptyArea = styled.div`
    height: 75%;
    display: flex;
    align-items: center;
    justify-content: center;
    border-top: 1px solid grey;
`;

const InnerArea = styled.div`
    flex: 0 0 5%;
`;

const Forecast = styled.div`
    height: 75%;
    display: flex;
    flex: 0 0 21%;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
`;
