
import React from 'react';
import {
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  Link,
  Container,
  Box,
  Chip,
} from '@material-ui/core';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import ArrowForwardIcon from '@material-ui/icons/ArrowForward';
import StarIcon from '@material-ui/icons/Star';
import { makeStyles } from '@material-ui/core/styles';
import { Link as RouterLink } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
  root: {
    background: '#f8f9fc',
    minHeight: '100vh',
    color: '#172033',
  },
  hero: {
    textAlign: 'center',
    padding: theme.spacing(10, 2, 7),
  },
  eyebrow: {
    color: '#635bdb',
    fontWeight: 700,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  heading: {
    fontWeight: 800,
    letterSpacing: '-1.5px',
    marginBottom: 20,
    [theme.breakpoints.down('xs')]: {
      fontSize: 36,
    },
  },
  subtitle: {
    maxWidth: 600,
    margin: '0 auto',
    lineHeight: 1.8,
    color: '#778198',
  },
  pricingSection: {
    paddingBottom: theme.spacing(10),
  },
  card: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: 18,
    border: '1px solid #e9ebf2',
    boxShadow: '0 8px 30px rgba(30, 41, 59, 0.04)',
    transition: 'all .25s ease',
    '&:hover': {
      transform: 'translateY(-7px)',
      boxShadow: '0 18px 45px rgba(30, 41, 59, 0.10)',
    },
  },
  popularCard: {
    border: '2px solid #635bdb',
    boxShadow: '0 15px 40px rgba(99, 91, 219, 0.12)',
  },
  cardContent: {
    padding: theme.spacing(4),
    flexGrow: 1,
  },
  planName: {
    fontWeight: 700,
    marginBottom: 10,
  },
  planDescription: {
    color: '#8991a4',
    fontSize: 14,
    minHeight: 42,
  },
  price: {
    fontSize: 48,
    fontWeight: 800,
    marginTop: 25,
    letterSpacing: -2,
  },
  pricePeriod: {
    color: '#8991a4',
    fontSize: 14,
  },
  featureList: {
    padding: 0,
    marginTop: 30,
    listStyle: 'none',
  },
  feature: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 18,
    color: '#596277',
    fontSize: 14,
  },
  featureIcon: {
    color: '#16a879',
    fontSize: 19,
    marginRight: 12,
  },
  button: {
    borderRadius: 10,
    padding: '13px 20px',
    fontWeight: 700,
    textTransform: 'none',
    boxShadow: 'none',
  },
  primaryButton: {
    background: '#635bdb',
    color: '#fff',
    '&:hover': {
      background: '#5148c4',
      boxShadow: 'none',
    },
  },
  secondaryButton: {
    border: '1px solid #dce0ea',
    color: '#30394d',
    '&:hover': {
      background: '#f4f5fa',
    },
  },
  popularChip: {
    background: '#635bdb',
    color: '#fff',
    fontWeight: 700,
    marginBottom: 20,
  },
  footer: {
    borderTop: '1px solid #e9ebf2',
    padding: theme.spacing(6, 0, 3),
    background: '#fff',
  },
  footerTitle: {
    fontWeight: 700,
    marginBottom: 18,
  },
  footerLink: {
    display: 'block',
    color: '#8991a4',
    marginBottom: 12,
    fontSize: 14,
  },
}));

const tiers = [
  {
    title: 'Free',
    price: '0',
    subtitle: 'Perfect for getting started',
    description: [
      '10 users included',
      '2 GB of storage',
      'Help center access',
      'Email support',
    ],
    buttonText: 'Get started free',
  },
  {
    title: 'Pro',
    price: '15',
    subtitle: 'Everything you need to grow',
    description: [
      '20 users included',
      '10 GB of storage',
      'Help center access',
      'Priority email support',
    ],
    buttonText: 'Start your free trial',
    popular: true,
  },
  {
    title: 'Enterprise',
    price: '30',
    subtitle: 'Advanced tools for your team',
    description: [
      '50 users included',
      '30 GB of storage',
      'Help center access',
      'Phone & email support',
    ],
    buttonText: 'Contact sales',
  },
];

const footers = [
  {
    title: 'Company',
    links: ['About us', 'Our team', 'Careers', 'Contact'],
  },
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Integrations', 'Updates'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Help center', 'Community'],
  },
  {
    title: 'Legal',
    links: ['Privacy policy', 'Terms of use'],
  },
];

export default function Pricing() {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      {/* Hero */}
      <Container maxWidth="md" className={classes.hero}>
        <Typography className={classes.eyebrow}>
          SIMPLE & TRANSPARENT PRICING
        </Typography>

        <Typography
          variant="h2"
          className={classes.heading}
        >
          Plans that scale with{' '}
          <span style={{ color: '#635bdb' }}>your growth.</span>
        </Typography>

        <Typography
          variant="body1"
          className={classes.subtitle}
        >
          Whether you're just starting out or growing your business,
          we have the right plan to help you achieve more.
          No hidden fees. Just simple pricing.
        </Typography>
      </Container>

      {/* Pricing cards */}
      <Container maxWidth="lg" className={classes.pricingSection}>
        <Grid container spacing={3} alignItems="stretch">
          {tiers.map((tier) => (
            <Grid item xs={12} sm={6} md={4} key={tier.title}>
              <Card
                className={`${classes.card} ${
                  tier.popular ? classes.popularCard : ''
                }`}
                elevation={0}
              >
                <CardContent className={classes.cardContent}>
                  {tier.popular && (
                    <Chip
                      icon={<StarIcon style={{ color: '#fff' }} />}
                      label="MOST POPULAR"
                      size="small"
                      className={classes.popularChip}
                    />
                  )}

                  <Typography
                    variant="h5"
                    className={classes.planName}
                  >
                    {tier.title}
                  </Typography>

                  <Typography className={classes.planDescription}>
                    {tier.subtitle}
                  </Typography>

                  <Box display="flex" alignItems="baseline">
                    <Typography className={classes.price}>
                      ${tier.price}
                    </Typography>
                    <Typography className={classes.pricePeriod}>
                      / month
                    </Typography>
                  </Box>

                  <Box mt={1} mb={3}>
                    <Typography variant="caption" color="textSecondary">
                      Billed monthly
                    </Typography>
                  </Box>

                  <Box borderTop="1px solid #edf0f5" />

                  <ul className={classes.featureList}>
                    {tier.description.map((feature) => (
                      <li key={feature} className={classes.feature}>
                        <CheckCircleIcon className={classes.featureIcon} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Box mt={4}>
                    <Button
                      component={RouterLink}
                      to="/auth/signup"
                      fullWidth
                      variant={tier.popular ? 'contained' : 'outlined'}
                      className={`${classes.button} ${
                        tier.popular
                          ? classes.primaryButton
                          : classes.secondaryButton
                      }`}
                      endIcon={<ArrowForwardIcon />}
                    >
                      {tier.buttonText}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <footer className={classes.footer}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {footers.map((footer) => (
              <Grid item xs={6} sm={3} key={footer.title}>
                <Typography className={classes.footerTitle}>
                  {footer.title}
                </Typography>

                {footer.links.map((item) => (
                  <Link
                    href="#"
                    className={classes.footerLink}
                    key={item}
                  >
                    {item}
                  </Link>
                ))}
              </Grid>
            ))}
          </Grid>

          <Box
            mt={5}
            pt={3}
            borderTop="1px solid #e9ebf2"
            textAlign="center"
          >
            <Typography variant="body2" color="textSecondary">
              © {new Date().getFullYear()} Your Website. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </footer>
    </div>
  );
}
