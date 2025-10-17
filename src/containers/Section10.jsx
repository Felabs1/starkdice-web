import { Container, Grid, Stack, Typography , Link} from "@mui/material";
import React from "react";
import Title from "../components/Title";
import { section10Content } from "../utils/content";

const { SOCIALS,subtitle } = section10Content;

const Section10 = () => {
  return (
    <Container maxWidth="md" sx={{ mt: { xs: 10, md: 20, lg: 25 } }}>
      <Title
        variant={{ xs: "h3", md: "h2" }}
        sx={{ textAlign: "center", mb: { xs: 5 } }}
      >
        Join us
      </Title>
      <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: { xs: 5, md: 8 } }}
        >
          {subtitle}
        </Typography>

      <Grid
        container
        spacing={3}
        justifyContent="center"
        sx={{ px: { xs: 0, md: 5, lg: 8 } }}
      >
        {SOCIALS.map(({ name, image, link }) => (
          <Grid
            item
            xs={6}
            md={2}
            key={name}
            sx={(theme) => ({
              cursor: "pointer",
              "& :hover": {
                "& img": {
                  transform: "scale(1.2)",
                  transition: "transform .3s",
                },
                "& p": { color: "text.primary", transition: "all .3s ease-in" },
              },
            })}
          >
          <Stack alignItems="center">
            <Link href={link} underline="none" target="_blank" rel="noopener noreferrer">
              <img src={image} alt={name} style={{ width: "120px", objectFit: "contain" }} />
            </Link>
            <Typography variant="body2" color="text.secondary">
              {name}
            </Typography>
          </Stack>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Section10;
