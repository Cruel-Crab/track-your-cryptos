import React, { useState, useEffect } from "react";
import { CryptoState } from "../CryptoContext";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { styled } from "@mui/material/styles";
import { CircularProgress } from "@mui/material";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";
import axios from "axios";
import { PriceHistory } from "../config/api";
import { chartDays } from "../config/data";
import SelectDayButton from "./SelectDayButton";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

const ContainerDiv = styled("div")(({ theme }) => ({
  width: "75%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  marginTop: 25,
  padding: 40,
  [theme.breakpoints.down("md")]: {
    width: "100%",
    padding: 20,
    paddingTop: 0,
  },
}));

const CoinInfoChart = (props) => {
  const [priceHistory, setPriceHistory] = useState();
  const [days, setDays] = useState("24h");
  const { currency } = CryptoState();

  const fetchCoinPriceHistory = async () => {
    const { data } = await axios.request(
      PriceHistory(props.id, days, currency)
    );
    setPriceHistory(data.data.history || []);
  };

  useEffect(() => {
    fetchCoinPriceHistory();
  }, [currency, days]);

  return (
    <ThemeProvider theme={darkTheme}>
      <ContainerDiv>
        {!priceHistory ? (
          <CircularProgress
            style={{ color: "gold" }}
            size={100}
            thickness={1}
          />
        ) : (
          <>
            <Line
              data={{
                labels: priceHistory.map((coin) => {
                  let date = new Date(coin.timestamp);
                  let time =
                    date.getHours() > 12
                      ? `${date.getHours() - 12}:${date.getMinutes()} PM`
                      : `${date.getHours()}:${date.getMinutes()} AM`;
                  return days === "24h" ? time : date.toLocaleDateString();
                }),
                datasets: [
                  {
                    data: priceHistory.map((coin) => coin.price),
                    label: `Price ( Past ${days} ) in ${currency}`,
                    borderColor: "#EEBC1D",
                  },
                ],
              }}
              options={{
                elements: {
                  point: { radius: 1 },
                },
              }}
            />

            <div
              style={{
                display: "flex",
                marginTop: 20,
                justifyContent: "space-around",
                width: "100%",
              }}
            >
              <div
                style={{
                  display: "flex",
                  marginTop: 20,
                  justifyContent: "space-around",
                  width: "100%",
                  flexWrap: "wrap", // Make buttons wrap on small screens
                  gap: 8, // Add spacing between buttons
                }}
              >
                {chartDays.map((day) => (
                  <SelectDayButton
                    type="button"
                    key={day.value}
                    onClick={() => setDays(day.value)}
                    selected={day.value === days}
                  >
                    {day.label}
                  </SelectDayButton>
                ))}
              </div>
            </div>
          </>
        )}
      </ContainerDiv>
    </ThemeProvider>
  );
};

export default CoinInfoChart;
