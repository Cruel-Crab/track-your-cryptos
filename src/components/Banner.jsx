import { Container, Typography } from "@mui/material";
import styled from "@emotion/styled";
import Carousel from "./Carousel";

const BannerWrapper = styled("div")({
  backgroundImage: 'url("/banner.jpg")',
});

const TaglineWrapper = styled("div")({
  display: "flex",
    height: "40%",
    flexDirection: "column",
    justifyContent: "center",
    textAlign: "center",
});

const Banner = () => {
  return (
    <BannerWrapper>
      <Container
        sx={{
          height: 400,
          display: "flex",
          flexDirection: "column",
          paddingTop: 10,
          justifyContent: "space-around",
        }}
      >
        <TaglineWrapper>
          <Typography
            variant="h2"
            style={{
              fontWeight: "bold",
              marginBottom: "15px",
              fontFamily: "Montserrat",
            }}
          >
            Track Cryptos
          </Typography>

          <Typography
            variant="subtitle2"
            style={{
              color: "darkgrey",
              textTransform: "capitalize",
              fontFamily: "Montserrat",
            }}
          >
            Get all the info regarding your favorite crypto currency here
          </Typography>
        </TaglineWrapper>
        <Carousel />
      </Container>
    </BannerWrapper>
  );
};

export default Banner;
