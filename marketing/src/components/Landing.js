import React from "react";
import {
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Container,
  Box,
  Chip,
} from "@material-ui/core";

import { makeStyles } from "@material-ui/core/styles";
import MaterialLink from "@material-ui/core/Link";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import VisibilityOutlinedIcon from "@material-ui/icons/VisibilityOutlined";
import { Link } from "react-router-dom";

const useStyles = makeStyles((theme) => ({
  root: {
    background: "#f8f9fc",
    minHeight: "100vh",
  },

  hero: {
    position: "relative",
    overflow: "hidden",
    background:
      "linear-gradient(120deg, #171d42 0%, #383b91 55%, #6558d9 100%)",
    color: "#fff",
    padding: theme.spacing(12, 2, 11),
    textAlign: "center",
    "&::before": {
      content: '""',
      position: "absolute",
      width: 350,
      height: 350,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.06)",
      top: -180,
      right: "10%",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      width: 250,
      height: 250,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.05)",
      bottom: -150,
      left: "10%",
    },
  },

  heroContent: {
    position: "relative",
    zIndex: 1,
  },

  eyebrow: {
    display: "inline-block",
    padding: "8px 16px",
    borderRadius: 30,
    background: "rgba(255,255,255,0.12)",
    color: "#d8d7ff",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 1.5,
    marginBottom: 24,
  },

  heroTitle: {
    fontWeight: 800,
    letterSpacing: "-1.5px",
    marginBottom: 20,
    [theme.breakpoints.down("xs")]: {
      fontSize: 36,
    },
  },

  heroDescription: {
    maxWidth: 650,
    margin: "0 auto",
    color: "#d4d6ed",
    lineHeight: 1.8,
  },

  heroButtons: {
    marginTop: theme.spacing(4),
    display: "flex",
    justifyContent: "center",
    gap: 16,
    flexWrap: "wrap",
  },

  primaryButton: {
    background: "#fff",
    color: "#383b91",
    padding: "12px 25px",
    borderRadius: 10,
    fontWeight: 700,
    textTransform: "none",
    "&:hover": {
      background: "#eeedff",
    },
  },

  secondaryButton: {
    color: "#fff",
    borderColor: "rgba(255,255,255,0.5)",
    padding: "12px 25px",
    borderRadius: 10,
    fontWeight: 600,
    textTransform: "none",
    "&:hover": {
      borderColor: "#fff",
      background: "rgba(255,255,255,0.08)",
    },
  },

  section: {
    paddingTop: theme.spacing(8),
    paddingBottom: theme.spacing(10),
  },

  sectionHeader: {
    marginBottom: theme.spacing(4),
  },

  sectionTitle: {
    fontWeight: 800,
    color: "#202944",
    marginBottom: 10,
  },

  sectionDescription: {
    color: "#8991a4",
  },

  card: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    borderRadius: 16,
    background: "#fff",
    border: "1px solid #edf0f5",
    boxShadow: "0 5px 25px rgba(30,41,59,0.04)",
    transition: "all .3s ease",
    "&:hover": {
      transform: "translateY(-7px)",
      boxShadow: "0 18px 40px rgba(30,41,59,0.12)",
    },
  },

  cardMedia: {
    height: 210,
    transition: "transform .4s ease",
  },

  cardContent: {
    flexGrow: 1,
    padding: theme.spacing(3),
  },

  category: {
    background: "#eeedff",
    color: "#6256ce",
    fontWeight: 700,
    fontSize: 11,
    marginBottom: 15,
  },

  cardTitle: {
    fontWeight: 700,
    color: "#202944",
    marginBottom: 10,
  },

  cardDescription: {
    color: "#8991a4",
    fontSize: 14,
    lineHeight: 1.7,
  },

  cardActions: {
    display: "flex",
    justifyContent: "space-between",
    padding: theme.spacing(0, 3, 3),
  },

  actionButton: {
    textTransform: "none",
    fontWeight: 600,
    color: "#6256ce",
  },

  editButton: {
    color: "#8991a4",
    textTransform: "none",
  },

  footer: {
    background: "#fff",
    borderTop: "1px solid #edf0f5",
    padding: theme.spacing(6, 2, 3),
  },

  footerTitle: {
    fontWeight: 700,
    color: "#202944",
    marginBottom: 10,
  },

  footerDescription: {
    color: "#8991a4",
    marginBottom: 25,
  },
}));

const cards = [
  {
    id: 1,
    title: "Beautiful Destinations",
    category: "Travel",
    description:
      "Discover amazing places and explore unforgettable destinations.",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800",
  },
  {
    id: 2,
    title: "Creative Workspace",
    category: "Lifestyle",
    description: "Find inspiration and create something extraordinary.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
  },
  {
    id: 3,
    title: "Mountain Adventures",
    category: "Adventure",
    description: "Experience nature and explore beautiful mountain landscapes.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 4,
    title: "Modern Architecture",
    category: "Design",
    description: "Explore modern architecture and stunning design concepts.",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800",
  },
  {
    id: 5,
    title: "Ocean Escape",
    category: "Travel",
    description: "Relax and enjoy beautiful beaches and crystal-clear waters.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
  {
    id: 6,
    title: "City Exploration",
    category: "Lifestyle",
    description: "Explore vibrant cities, cultures and new experiences.",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800",
  },
  {
    id: 7,
    title: "Forest Retreat",
    category: "Nature",
    description: "Reconnect with nature in peaceful green surroundings.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800",
  },
  {
    id: 8,
    title: "Minimal Interiors",
    category: "Design",
    description: "Get inspired by minimal and beautiful interior spaces.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
  },
  {
    id: 9,
    title: "Golden Sunset",
    category: "Photography",
    description: "Capture beautiful moments and unforgettable sunsets.",
    image: "https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=800",
  },
];

function Copyright() {
  return (
    <Typography variant="body2" color="textSecondary" align="center">
      © {new Date().getFullYear()}{" "}
      <MaterialLink component={Link} to="/" color="inherit">
        Your Website
      </MaterialLink>
      . All rights reserved.
    </Typography>
  );
}

export default function Album() {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <main>
        {/* Hero Section */}
        <section className={classes.hero}>
          <Container maxWidth="md" className={classes.heroContent}>
            <Typography className={classes.eyebrow}>
              WELCOME TO YOUR WEBSITE
            </Typography>

            <Typography
              component="h1"
              variant="h2"
              className={classes.heroTitle}
            >
              Explore. Discover. Create.
            </Typography>

            <Typography variant="h6" className={classes.heroDescription}>
              Discover amazing collections, explore inspiring ideas and find
              everything you need in one place.
            </Typography>

            <Box className={classes.heroButtons}>
              <Button
                component={Link}
                to="/pricing"
                className={classes.primaryButton}
                endIcon={<ArrowForwardIcon />}
              >
                Explore Plans
              </Button>

              <Button
                component={Link}
                to="/pricing"
                variant="outlined"
                className={classes.secondaryButton}
              >
                View Pricing
              </Button>
            </Box>
          </Container>
        </section>

        {/* Cards Section */}
        <Container maxWidth="lg" className={classes.section}>
          <Box className={classes.sectionHeader}>
            <Typography variant="h4" className={classes.sectionTitle}>
              Explore our collection
            </Typography>

            <Typography className={classes.sectionDescription}>
              Handpicked collections and inspiring ideas for you.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {cards.map((card) => (
              <Grid item key={card.id} xs={12} sm={6} md={4}>
                <Card className={classes.card} elevation={0}>
                  <CardMedia
                    className={classes.cardMedia}
                    image={card.image}
                    title={card.title}
                  />

                  <CardContent className={classes.cardContent}>
                    <Chip
                      label={card.category}
                      size="small"
                      className={classes.category}
                    />

                    <Typography variant="h6" className={classes.cardTitle}>
                      {card.title}
                    </Typography>

                    <Typography className={classes.cardDescription}>
                      {card.description}
                    </Typography>
                  </CardContent>

                  <Box className={classes.cardActions}>
                    <Button
                      size="small"
                      className={classes.actionButton}
                      startIcon={<VisibilityOutlinedIcon />}
                    >
                      View details
                    </Button>

                    <Button
                      size="small"
                      className={classes.editButton}
                      startIcon={<EditOutlinedIcon />}
                    >
                      Edit
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </main>

      {/* Footer */}
      <footer className={classes.footer}>
        <Container maxWidth="lg">
          <Typography
            variant="h6"
            align="center"
            className={classes.footerTitle}
          >
            Your Website
          </Typography>

          <Typography align="center" className={classes.footerDescription}>
            Discover more. Experience better.
          </Typography>

          <Copyright />
        </Container>
      </footer>
    </div>
  );
}
