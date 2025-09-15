import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import axios from "axios";
import { TrendingCoins } from "../config/api";
import { CryptoState } from "../CryptoContext";
import { trendingData } from "../config/sampleData";
import AliceCarousel from "react-alice-carousel";
import { Link } from "react-router-dom";
import "./carousel.css";

const CarouselWrapper = styled("div")({
  height: "50%",
  display: "flex",
  alignItems: "center",
});

function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const Carousel = () => {
  const [trending, setTrending] = useState([]);

  const { currency, symbol } = CryptoState();
  const fetchTrendingCoins = async () => {
    // avoid api calls currenty
    const { data } = await axios.request(TrendingCoins(currency));
    setTrending(data.data.coins);
  };
  console.log({ trending });

  useEffect(() => {
    fetchTrendingCoins();
  }, [currency]);

  const items = trending.map((coin) => {
    const inProfit = Number(coin.change) >= 0;
    return (
      <Link className="carouselItem" to={`/coins/${coin.uuid}`}>
        <img
          src={coin.iconUrl}
          alt={coin.name}
          height="80"
          style={{ marginBottom: 10 }}
        />
        <span>
          {coin?.symbol}
          &nbsp;
          <span style={{ fontWeight: 500 }}>
            <span style={{ color: inProfit ? "rgb(14, 203, 129)" : "red" }}>
              {inProfit && "+"}
              {coin.change}%
            </span>
          </span>
        </span>

        <span style={{ fontSize: 22, fontWeight: 500 }}>
          {symbol} {numberWithCommas(Number(coin.price).toFixed(2))}
        </span>
      </Link>
    );
  });

  const responsive = {
    0: {
      items: 2,
    },
    512: {
      items: 3,
    },
    1024: {
      items: 4,
    },
  };

  return (
    <>
      <CarouselWrapper>
        <AliceCarousel
          mouseTracking
          infinite
          autoPlayInterval={1000}
          animationDuration={1500}
          disableDotsControls
          disableButtonsControls
          responsive={responsive}
          autoPlay
          items={items}
        />
      </CarouselWrapper>
    </>
  );
};

export default Carousel;
