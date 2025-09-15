import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { SingleCoin, PriceHistory } from "../config/api";
import { CryptoState } from "../CryptoContext";
import CoinInfoChart from "../components/CoinInfoChart";
import { styled } from "@mui/material/styles";
import { LinearProgress, Typography } from "@mui/material";

const PREFIX = "CoinDetails";
const classes = {
  headings: `${PREFIX}-headings`,
};

const ContainerDiv = styled("div")(({ theme }) => ({
  display: "flex",
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    alignItems: "center",
  },
}));
const SidebarDiv = styled("div")(({ theme }) => ({
  width: "30%",
  [theme.breakpoints.down("md")]: {
    width: "100%",
  },
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  marginTop: 25,
  padding: 25,
  borderRight: "2px solid grey",

  [`& .${classes.headings}`]: {
    fontWeight: "bold",
    marginBottom: 20,
    fontFamily: "Montserrat",
  },
  [`& .${classes.desc}`]: {
    width: "100%",
    fontFamily: "Montserrat",
    padding: 25,
    paddingBottom: 15,
    paddingTop: 0,
    textAlign: "justify",
  },
  [`& .marketData`]: {
    alignSelf: "start",
    paddingTop: 10,
    width: "100%",
    [theme.breakpoints.down("md")]: {
      display: "flex",
      justifyContent: "space-around",
      flexWrap: "wrap",
    },
    [theme.breakpoints.down("sm")]: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    [theme.breakpoints.down("xs")]: {
      alignItems: "start",
    },
  },
}));

function numberWithCommas(x) {
  return x?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const CoinDetails = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const { symbol, currency } = CryptoState();

  const fetchCoinDetails = async () => {
    const { data } = await axios.request(SingleCoin(id, currency));
    setCoin(data.data.coin || {});
  };

  useEffect(() => {
    fetchCoinDetails();
  }, [currency]);

  if (!coin) return <LinearProgress style={{ backgroundColor: "gold" }} />;

  return (
    <ContainerDiv>
      <SidebarDiv>
        <img
          src={coin?.iconUrl}
          alt={coin?.name}
          height="200"
          style={{ marginBottom: 20 }}
        />
        <Typography variant="h3" className={classes.heading}>
          {coin?.name}
        </Typography>
        <Typography variant="subtitle1" className={classes.desc}>
          {coin?.description}
        </Typography>

        <div className="marketData">
          <span
            style={{ display: "flex", whiteSpace: "nowrap", marginBottom: 8 }}
          >
            <Typography
              variant="h5"
              className={classes.headings}
              style={{ marginRight: 6 }}
            >
              Rank:
            </Typography>
            <Typography variant="h5" style={{ fontFamily: "Montserrat" }}>
              {coin?.rank}
            </Typography>
          </span>

          <span
            style={{
              display: "flex",
              marginBottom: 8,
              maxWidth: "100%",
              flexWrap: "wrap",
            }}
          >
            <Typography
              variant="h5"
              className={classes.headings}
              style={{ marginRight: 6 }}
            >
              Current Price:
            </Typography>
            <Typography variant="h5" style={{ fontFamily: "Montserrat" }}>
              {symbol} {Number(coin.price).toFixed(2)}
            </Typography>
          </span>

          <span
            style={{
              display: "flex",
              marginBottom: 8,
              maxWidth: "100%",
              flexWrap: "wrap",
            }}
          >
            <Typography
              variant="h5"
              className={classes.headings}
              style={{ marginRight: 6 }}
            >
              Market Cap:
            </Typography>
            <Typography variant="h5" style={{
                fontFamily: "Montserrat",
                wordBreak: "break-all",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}>
              {symbol}{" "}
              {numberWithCommas(coin?.marketCap).toString().slice(0, -6)}M
            </Typography>
          </span>
        </div>
      </SidebarDiv>

      <CoinInfoChart id={id} />
    </ContainerDiv>
  );
};

export default CoinDetails;
