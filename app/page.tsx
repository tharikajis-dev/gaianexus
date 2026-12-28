"use client";

import Image from "next/image";
import {
  Agriculture,
  AutoAwesome,
  Biotech,
  CheckCircle,
  Download,
  EmojiNature,
  Forest,
  Language,
  LocalFlorist,
  MailOutline,
  PhoneInTalk,
  Science,
  Spa,
  WaterDrop,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { type Messages, getMessages } from "@/app/i18n/translations";
import { useLocale } from "@/app/hooks/useLocale";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { SectionEyebrow } from "@/app/components/SectionEyebrow";
import { Hero3DScene, LivingSoil3D, OutcomesBackdrop, TiltCard } from "@/app/components/ThreeD";
import { OutcomeIcon, ProductEmblem } from "@/app/components/ProductThumb";

export default function Home() {
  const [locale, setLocale] = useLocale();
  const t: Messages = getMessages(locale);

  return (
    <Box className="min-h-screen" sx={{ bgcolor: "transparent" }}>
      <Navbar locale={locale} setLocale={setLocale} t={t} />
      <Box component="main">

      {/* ── HERO ── */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          pt: { xs: 9, md: 14 },
          pb: { xs: 9, md: 14 },
          minHeight: { md: "92vh" },
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Background photo */}
        <Image
          src="/assets/bg3.png"
          alt="Aman natural agricultural inputs in a green systemic farming field"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "72% center", filter: "saturate(1.08) contrast(1.03)" }}
        />
        {/* Cinematic grade: deep green at the text, field visible at right */}
        <Box sx={{
          position: "absolute", inset: 0,
          background: "linear-gradient(90deg, rgba(8,28,20,0.94) 0%, rgba(13,42,30,0.84) 42%, rgba(13,42,30,0.38) 72%, rgba(13,42,30,0.18) 100%), linear-gradient(0deg, rgba(8,28,20,0.55) 0%, transparent 45%)",
          pointerEvents: "none",
        }} />
        {/* Decorative circles */}
        <Box sx={{
          position: "absolute", top: -80, right: -80, width: 400, height: 400,
          borderRadius: "50%", background: "radial-gradient(circle, rgba(46,140,94,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <Box sx={{
          position: "absolute", bottom: -120, left: -60, width: 500, height: 500,
          borderRadius: "50%", background: "radial-gradient(circle, rgba(139,94,60,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        {/* Leaf dots pattern */}
        <Box sx={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "28px 28px", pointerEvents: "none",
        }} />

        {/* 3D depth scene: floating leaves/seeds/pollen + orbiting logo medallion */}
        <Hero3DScene />

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
          <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
            <Grid size={{ xs: 12, lg: 7 }}>
              <Chip
                label={t.hero.badge}
                size="small"
                sx={{
                  mb: 3,
                  color: "rgba(255,255,255,0.85)",
                  bgcolor: "rgba(255,255,255,0.10)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  fontSize: "0.72rem",
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  color: "white",
                  fontSize: { xs: "2.75rem", sm: "3.6rem", md: "4.6rem", lg: "5.4rem" },
                  lineHeight: 1.02,
                  letterSpacing: "-0.018em",
                  fontWeight: 600,
                  mb: 3,
                  maxWidth: 760,
                }}
              >
                {t.hero.title}
              </Typography>
              <Typography
                variant="h6"
                component="p"
                sx={{
                  color: "rgba(255,255,255,0.72)",
                  fontWeight: 400,
                  lineHeight: 1.65,
                  maxWidth: 580,
                  mb: 5,
                  fontSize: { xs: "1rem", md: "1.1rem" },
                }}
              >
                {t.hero.subtitle}
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={7}>
                <Button
                  href="/assets/gaianexus-brochure.pdf"
                  download
                  variant="contained"
                  size="large"
                  startIcon={<Download />}
                  sx={{
                    color: "#081C14 !important",
                    background: "linear-gradient(135deg, #E7D3A7 0%, #C8A96E 55%, #B08844 100%)",
                    fontWeight: 800,
                    px: 4,
                    py: 1.5,
                    boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
                    "&:hover": { background: "linear-gradient(135deg, #F0E4CE 0%, #C8A96E 60%, #8B5E3C 100%)" },
                  }}
                >
                  {t.hero.cta_primary}
                </Button>
                <Button
                  href="#technology"
                  variant="outlined"
                  size="large"
                  sx={{
                    color: "#fff !important",
                    borderColor: "rgba(255,255,255,0.35)",
                    fontWeight: 600,
                    px: 4,
                    py: 1.5,
                    "&:hover": { bgcolor: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.6)" },
                  }}
                >
                  {t.hero.cta_secondary}
                </Button>
              </Stack>

              {/* Stats */}
              <Grid container spacing={2}>
                {t.hero.stats.map((stat) => (
                  <Grid key={stat.label} size={{ xs: 12, sm: 4 }}>
                    <Box
                      sx={{
                        p: { xs: 2, md: 2.5 },
                        borderRadius: "16px",
                        bgcolor: "rgba(255,255,255,0.07)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: { xs: "1.9rem", md: "2.3rem" },
                          fontFamily: "var(--font-display-stack)",
                          fontWeight: 700,
                          color: "#C8A96E",
                          lineHeight: 1.1,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography sx={{ color: "rgba(255,255,255,0.60)", fontSize: "0.82rem", mt: 0.5 }}>
                        {stat.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* Pillars panel */}
            <Grid size={{ xs: 12, lg: 5 }}>
              <Box
                sx={{
                  bgcolor: "rgba(255,255,255,0.06)",
                  borderRadius: "24px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  p: { xs: 3, md: 4 },
                  backdropFilter: "blur(12px)",
                }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: "#C8A96E", fontWeight: 700, letterSpacing: "0.14em", display: "block", mb: 1 }}
                >
                  {t.hero.pillars.eyebrow}
                </Typography>
                <Typography variant="h5" component="h2" sx={{ color: "white", fontWeight: 700, mb: 3.5, lineHeight: 1.25 }}>
                  {t.hero.pillars.title}
                </Typography>

                <Stack spacing={3}>
                  {t.hero.pillars.items.map((pillar, i) => {
                    const icons = [<Spa key="spa" />, <Science key="sci" />, <WaterDrop key="water" />];
                    return (
                      <Stack key={pillar.title} direction="row" spacing={2} alignItems="flex-start">
                        <Avatar
                          variant="rounded"
                          sx={{
                            width: 44,
                            height: 44,
                            bgcolor: "rgba(200,169,110,0.15)",
                            color: "#C8A96E",
                            borderRadius: "12px",
                            flexShrink: 0,
                          }}
                        >
                          {icons[i]}
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: "white", fontWeight: 700, mb: 0.5, fontSize: "0.95rem" }}>
                            {pillar.title}
                          </Typography>
                          <Typography sx={{ color: "rgba(255,255,255,0.58)", fontSize: "0.83rem", lineHeight: 1.55 }}>
                            {pillar.body}
                          </Typography>
                        </Box>
                      </Stack>
                    );
                  })}
                </Stack>

                <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", my: 3.5 }} />
                <Stack direction="row" flexWrap="wrap" gap={1} useFlexGap>
                  {["Soil regeneration", "Crop immunity", "Pollinator safe", "Paddy cultivation"].map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        bgcolor: "rgba(200,169,110,0.12)",
                        color: "#E7D3A7",
                        border: "1px solid rgba(200,169,110,0.20)",
                        fontSize: "0.73rem",
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── MARQUEE ── */}
      <Box aria-hidden="true" sx={{ bgcolor: "#081C14", color: "#E7D3A7", overflow: "hidden", py: 1.75, borderTop: "1px solid rgba(200,169,110,0.45)", borderBottom: "1px solid rgba(200,169,110,0.45)" }}>
        <Box className="gaia-marquee-track">
          {[0, 1].map((copy) => (
            <Stack key={copy} direction="row" spacing={5} sx={{ pr: 5, flexShrink: 0 }} alignItems="center">
              {[...t.hero.stats.map((stat) => `${stat.value} ${stat.label}`), ...t.hero.pillars.items.map((pillar) => pillar.title), t.vision.title].map((item) => (
                <Typography key={`${copy}-${item}`} sx={{ whiteSpace: "nowrap", fontFamily: "var(--font-display-stack)", fontSize: "1.25rem", fontWeight: 600, letterSpacing: "0.01em" }}>
                  {item} <Box component="span" sx={{ color: "#C8A96E", pl: 5 }}>✦</Box>
                </Typography>
              ))}
            </Stack>
          ))}
        </Box>
      </Box>

      {/* ── VISION ── */}
      <Box sx={{ position: "relative", overflow: "hidden", py: { xs: 7, md: 10 } }}>
        <Image
          src="/assets/background.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <Box sx={{
          position: "absolute", inset: 0,
          background: "linear-gradient(100deg, rgba(8,28,20,0.93) 0%, rgba(13,42,30,0.82) 55%, rgba(13,42,30,0.45) 100%)",
          pointerEvents: "none",
        }} />
        <Container maxWidth="xl" sx={{ position: "relative" }}>
          <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                variant="overline"
                sx={{ color: "#C8A96E", fontWeight: 800, letterSpacing: "0.16em", display: "block", fontSize: "0.72rem" }}
              >
                {t.vision.eyebrow}
              </Typography>
              <Typography variant="h2" sx={{ mt: 1.5, mb: 3, maxWidth: 560, color: "white" }}>
                {t.vision.title}
              </Typography>
              <Typography
                variant="h6"
                component="p"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  fontStyle: "italic",
                  fontFamily: "var(--font-display-stack)",
                  fontWeight: 500,
                  lineHeight: 1.8,
                  borderLeft: "3px solid",
                  borderColor: "#C8A96E",
                  pl: 3,
                  maxWidth: 560,
                  fontSize: { xs: "1.25rem", md: "1.45rem" },
                }}
              >
                &ldquo;{t.vision.quote}&rdquo;
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Grid container spacing={2}>
                {t.vision.impact.map((item) => (
                  <Grid key={item} size={{ xs: 12, sm: 6 }}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        height: "100%",
                        borderRadius: "16px",
                        border: "1px solid rgba(255,255,255,0.18)",
                        bgcolor: "rgba(255,255,255,0.10)",
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      <Stack direction="row" spacing={1.5} alignItems="flex-start">
                        <CheckCircle sx={{ color: "#C8A96E", fontSize: 20, mt: "1px", flexShrink: 0 }} />
                        <Typography fontWeight={600} sx={{ fontSize: "0.92rem", lineHeight: 1.5, color: "white" }}>
                          {item}
                        </Typography>
                      </Stack>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── MISSION / STORY ── */}
      <Box component="section" aria-label="Our story and vision" id="story" sx={{ py: { xs: 9, md: 14 }, bgcolor: "#FAF5EE" }}>
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 6, md: 8 }} alignItems="stretch">
            <Grid size={{ xs: 12, md: 5 }}>
              <SectionEyebrow>{t.mission.eyebrow}</SectionEyebrow>
              <Typography variant="h2" sx={{ mt: 1.5, mb: 2.5, maxWidth: 480 }}>
                {t.mission.title}
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 4, lineHeight: 1.75, maxWidth: 440 }}>
                {t.mission.body}
              </Typography>
              <Stack spacing={2.5}>
                {t.mission.points.map((point) => (
                  <Stack key={point} direction="row" spacing={1.75} alignItems="flex-start">
                    <CheckCircle
                      sx={{ color: "primary.main", mt: "1px", fontSize: 22, flexShrink: 0 }}
                    />
                    <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>{point}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
              <Box
                sx={{
                  bgcolor: "#FAF5EE",
                  borderRadius: "24px",
                  p: { xs: 3, md: 4.5 },
                  height: "100%",
                  border: "1px solid rgba(30,91,67,0.08)",
                }}
              >
                <SectionEyebrow>{t.mission.features.eyebrow}</SectionEyebrow>
                <Typography variant="h4" component="h3" sx={{ mt: 1.25, mb: 3.5, maxWidth: 440 }}>
                  {t.mission.features.title}
                </Typography>
                <Grid container spacing={2.5}>
                  {t.mission.features.items.map((item, i) => {
                    const icons = [
                      <Agriculture key="ag" fontSize="small" />,
                      <Biotech key="bt" fontSize="small" />,
                      <Science key="sc" fontSize="small" />,
                      <Forest key="fo" fontSize="small" />,
                    ];
                    const colors = ["primary", "secondary", "primary", "primary"] as const;
                    return (
                      <Grid key={item.title} size={{ xs: 12, sm: 6 }}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2.5,
                            height: "100%",
                            borderRadius: "16px",
                            bgcolor: "white",
                            border: "1px solid rgba(30,91,67,0.08)",
                            transition: "box-shadow 0.2s, transform 0.2s",
                            "&:hover": {
                              boxShadow: "0 8px 24px rgba(30,91,67,0.10)",
                              transform: "translateY(-2px)",
                            },
                          }}
                        >
                          <Avatar
                            variant="rounded"
                            sx={{
                              width: 40,
                              height: 40,
                              mb: 1.5,
                              bgcolor: i === 1 ? "rgba(139,94,60,0.10)" : "rgba(30,91,67,0.08)",
                              color: i === 1 ? "secondary.main" : "primary.main",
                              borderRadius: "10px",
                            }}
                          >
                            {icons[i]}
                          </Avatar>
                          <Typography fontWeight={700} sx={{ mb: 0.75, fontSize: "0.92rem" }}>
                            {item.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                            {item.body}
                          </Typography>
                        </Paper>
                      </Grid>
                    );
                  })}
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── TECHNOLOGY ── */}
      <Box component="section" aria-label="Systemic farming technology" id="technology" sx={{ py: { xs: 9, md: 14 }, bgcolor: "#F3EAD8" }}>
        <Container maxWidth="xl">
          {/* Section header */}
          <Box sx={{ mb: { xs: 6, md: 8 }, maxWidth: 700 }}>
            <SectionEyebrow>{t.technology.eyebrow}</SectionEyebrow>
            <Typography variant="h2" sx={{ mt: 1.5, mb: 2 }}>{t.technology.title}</Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}>
              {t.technology.subtitle}
            </Typography>
          </Box>

          {/* Tech cards */}
          <Grid container spacing={3} sx={{ mb: 8 }}>
            {t.technology.cards.map((card, i) => {
              const cardIcons = [
                <AutoAwesome key="aw" />,
                <Agriculture key="ag" />,
                <EmojiNature key="en" />,
              ];
              const cardColors = ["#1E5B43", "#8B5E3C", "#1E5B43"];
              return (
                <Grid key={card.title} size={{ xs: 12, md: 4 }}>
                  <Card
                    sx={{
                      height: "100%",
                      borderRadius: "20px",
                      border: "1px solid rgba(30,91,67,0.08)",
                      transition: "box-shadow 0.2s, transform 0.2s",
                      "&:hover": { boxShadow: "0 16px 40px rgba(30,91,67,0.12)", transform: "translateY(-3px)" },
                    }}
                  >
                    <CardContent sx={{ p: 3.5 }}>
                      <Box
                        sx={{
                          width: 54,
                          height: 54,
                          borderRadius: "14px",
                          bgcolor: `${cardColors[i]}14`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 2.5,
                          color: cardColors[i],
                        }}
                      >
                        {cardIcons[i]}
                      </Box>
                      <Typography variant="h5" component="h3" fontWeight={700} sx={{ mb: 1.5, letterSpacing: "-0.01em" }}>
                        {card.title}
                      </Typography>
                      <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                        {card.body}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          {/* Living soil: isometric 3D strata (canopy / topsoil / microbes / water) */}
          <Box sx={{ mb: 8 }}>
            <LivingSoil3D
              eyebrow={t.hero.pillars.eyebrow}
              title={t.hero.pillars.title}
              items={t.hero.pillars.items}
            />
          </Box>

          {/* Process + Products row */}
          <Grid container spacing={3}>
            {/* 3-step process */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                id="process"
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: "20px",
                  height: "100%",
                  border: "1px solid rgba(30,91,67,0.08)",
                  bgcolor: "white",
                  scrollMarginTop: 100,
                }}
              >
                <SectionEyebrow>{t.technology.process.eyebrow}</SectionEyebrow>
                <Typography variant="h4" component="h3" sx={{ mt: 1.25, mb: 4 }}>
                  {t.technology.process.title}
                </Typography>
                <Stack spacing={4}>
                  {t.technology.process.steps.map((step, i) => {
                    const stepIcons = [<Spa key="s" />, <Biotech key="b" />, <LocalFlorist key="l" />];
                    return (
                      <Stack key={step.step} direction="row" spacing={2.5}>
                        <Box sx={{ position: "relative", flexShrink: 0 }}>
                          <Avatar
                            variant="rounded"
                            sx={{
                              width: 52,
                              height: 52,
                              bgcolor: i === 1 ? "rgba(139,94,60,0.08)" : "rgba(30,91,67,0.08)",
                              color: i === 1 ? "secondary.main" : "primary.main",
                              borderRadius: "14px",
                            }}
                          >
                            {stepIcons[i]}
                          </Avatar>
                          {i < 2 && (
                            <Box sx={{
                              position: "absolute",
                              left: "50%",
                              top: "100%",
                              transform: "translateX(-50%)",
                              width: 2,
                              height: 20,
                              bgcolor: "rgba(30,91,67,0.15)",
                              mt: 0.5,
                            }} />
                          )}
                        </Box>
                        <Box>
                          <Typography
                            variant="caption"
                            sx={{ color: "primary.main", fontWeight: 800, letterSpacing: "0.12em", display: "block" }}
                          >
                            STEP {step.step}
                          </Typography>
                          <Typography variant="h6" component="h4" fontWeight={700} sx={{ mb: 0.5, mt: 0.25 }}>
                            {step.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                            {step.body}
                          </Typography>
                        </Box>
                      </Stack>
                    );
                  })}
                </Stack>
              </Paper>
            </Grid>

            {/* Signature products */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: "20px",
                  height: "100%",
                  border: "1px solid rgba(30,91,67,0.08)",
                  bgcolor: "white",
                }}
              >
                <SectionEyebrow>{t.technology.products_section.eyebrow}</SectionEyebrow>
                <Typography variant="h4" sx={{ mt: 1.25, mb: 4 }}>
                  {t.technology.products_section.title}
                </Typography>
                <Stack spacing={2.5}>
                  {t.technology.products_section.items.map((product, i) => {
                    const productIcons = [<LocalFlorist key="lf" />, <WaterDrop key="wd" />, <Spa key="sp" />];
                    const productColors = ["primary.main", "secondary.main", "#8A5A2B"];
                    return (
                      <Box
                        key={product.name}
                        sx={{
                          p: 2.5,
                          borderRadius: "14px",
                          border: "1px solid rgba(30,91,67,0.08)",
                          bgcolor: "#FFFDF8",
                          transition: "all 0.2s",
                          "&:hover": { bgcolor: "#F3EAD8", borderColor: "rgba(30,91,67,0.18)" },
                        }}
                      >
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                          <Avatar
                            variant="rounded"
                            sx={{
                              width: 44,
                              height: 44,
                              bgcolor: i === 1 ? "rgba(139,94,60,0.08)" : i === 2 ? "rgba(138,90,43,0.08)" : "rgba(30,91,67,0.08)",
                              color: productColors[i],
                              borderRadius: "12px",
                              flexShrink: 0,
                            }}
                          >
                            {productIcons[i]}
                          </Avatar>
                          <Box>
                            <Typography fontWeight={800} sx={{ mb: 0.5, fontSize: "0.95rem" }}>
                              {product.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                              {product.body}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    );
                  })}
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── FIELD VISUAL BANNER ── */}
      <Box sx={{ position: "relative", height: { xs: 320, md: 520 }, overflow: "hidden" }}>
        <Image
          src="/assets/bg3.png"
          alt="Systemic farming in the field — defense priming and harvest"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 62%", filter: "saturate(1.1) contrast(1.03)" }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(8,28,20,0.05) 0%, rgba(8,28,20,0.88) 100%)",
          }}
        />
        <Container maxWidth="xl" sx={{ position: "relative", height: "100%", display: "flex", alignItems: "flex-end", pb: { xs: 4, md: 6 } }}>
          <Typography
            variant="h4"
            component="p"
            sx={{ color: "#FAF5EE", fontWeight: 600, maxWidth: 640, lineHeight: 1.08, fontSize: { xs: "2.1rem", md: "3.2rem" } }}
          >
            {t.technology.process.title}
          </Typography>
        </Container>
      </Box>

      {/* ── BENEFITS ── */}
      <Box
        component="section"
        aria-label="What you can expect from systemic farming"
        id="benefits"
        sx={{
          py: { xs: 12, md: 17 },
          position: "relative",
          overflow: "hidden",
          isolation: "isolate",
          bgcolor: "#081C14",
        }}
      >
        {/* Current BG photo (field + Aman bottles from defense-priming-02.png),
            cropped free of poster text and re-graded deep-green / golden. */}
        <Box className="gaia-outcomes-photo" aria-hidden="true">
          <Image
            src="/assets/benefits-field-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "68% 42%" }}
          />
        </Box>
        <Box sx={{
          position: "absolute", inset: 0, zIndex: 1,
          background:
            "radial-gradient(ellipse 55% 45% at 88% 0%, rgba(255,196,96,0.34) 0%, transparent 62%), linear-gradient(102deg, rgba(6,24,17,0.93) 0%, rgba(10,38,27,0.82) 52%, rgba(63,42,24,0.62) 100%), linear-gradient(180deg, rgba(8,28,20,0.55) 0%, transparent 26%, transparent 68%, rgba(6,24,17,0.72) 100%)",
          pointerEvents: "none",
        }} />
        <OutcomesBackdrop />
        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
          <Grid container spacing={4} alignItems="flex-end" sx={{ mb: { xs: 6, md: 8 } }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                variant="overline"
                sx={{
                  color: "#E7D3A7", fontWeight: 800, letterSpacing: "0.18em",
                  display: "flex", alignItems: "center", gap: 1.5, mb: 1,
                  "&::before": { content: '""', width: 44, height: 2, borderRadius: 2, background: "linear-gradient(90deg, #C8A96E, rgba(200,169,110,0))" },
                }}
              >
                {t.benefits.eyebrow}
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  color: "#FFFDF8",
                  mt: 1,
                  fontSize: { xs: "2.15rem", md: "3.15rem" },
                  lineHeight: 1.05,
                  letterSpacing: "-0.015em",
                  textShadow: "0 6px 32px rgba(0,0,0,0.45)",
                }}
              >
                {t.benefits.title}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography sx={{ color: "rgba(250,245,238,0.84)", lineHeight: 1.75, fontSize: "1.02rem", borderLeft: "2px solid rgba(200,169,110,0.65)", pl: 2.5 }}>
                {t.benefits.subtitle}
              </Typography>
            </Grid>
          </Grid>

          <Grid container spacing={2.25} sx={{ pb: { md: 4 } }}>
            {t.benefits.items.map((item, i) => (
              <Grid key={item} size={{ xs: 12, sm: 6, md: 4 }}>
                <Box
                  sx={{
                    p: 2.75,
                    borderRadius: "20px",
                    background: "linear-gradient(145deg, rgba(250,245,238,0.14) 0%, rgba(250,245,238,0.055) 100%)",
                    border: "1px solid rgba(231,211,167,0.34)",
                    boxShadow: "0 22px 44px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.20)",
                    backdropFilter: "blur(14px) saturate(1.25)",
                    WebkitBackdropFilter: "blur(14px) saturate(1.25)",
                    transform: { md: `translateY(${(i % 3) * 14}px)` },
                    transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1), background 0.35s, border-color 0.35s",
                    "@media (prefers-reduced-motion: reduce)": { transition: "none", transform: "none" },
                    "&:hover": {
                      background: "linear-gradient(145deg, rgba(250,245,238,0.20) 0%, rgba(200,169,110,0.12) 100%)",
                      borderColor: "rgba(231,211,167,0.72)",
                      transform: { md: `translateY(${(i % 3) * 14 - 7}px)` },
                    },
                    height: "100%",
                  }}
                >
                  <Stack direction="row" spacing={1.75} alignItems="flex-start">
                    <Box sx={{
                      width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: "radial-gradient(circle at 35% 28%, #FFE9B8 0%, #C8A96E 58%, #8B5E3C 100%)",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.55)",
                    }}>
                      <OutcomeIcon index={i} />
                    </Box>
                    <Typography sx={{ color: "rgba(255,253,248,0.94)", lineHeight: 1.62, fontSize: "0.95rem", fontWeight: 550, pt: 0.6 }}>
                      {item}
                    </Typography>
                  </Stack>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── PRODUCTS ── */}
      <Box component="section" aria-label="Aman Series products" id="products" sx={{ py: { xs: 9, md: 14 }, bgcolor: "#FAF5EE", scrollMarginTop: 80 }}>
        <Container maxWidth="xl">
          <Box sx={{ mb: { xs: 6, md: 8 }, textAlign: "center", maxWidth: 640, mx: "auto" }}>
            <SectionEyebrow>{t.products.eyebrow}</SectionEyebrow>
            <Typography variant="h2" sx={{ mt: 1.5, mb: 2 }}>{t.products.title}</Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}>
              {t.products.subtitle}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {t.products.items.map((item, i) => {
              const productImages: Record<number, string> = {
                0: "/assets/aman-bio-vaccine.png",
                1: "/assets/aman-bio-cocktail.png",
                2: "/assets/bacillus-subtilis-seaweed.png",
              };
              const gradients = [
                "linear-gradient(135deg, rgba(30,91,67,0.06) 0%, rgba(30,91,67,0.02) 100%)",
                "linear-gradient(135deg, rgba(139,94,60,0.06) 0%, rgba(139,94,60,0.02) 100%)",
                "linear-gradient(135deg, rgba(138,90,43,0.06) 0%, rgba(138,90,43,0.02) 100%)",
              ];
              const tagColors = [
                { bgcolor: "rgba(30,91,67,0.08)", color: "primary.main" },
                { bgcolor: "rgba(139,94,60,0.08)", color: "secondary.main" },
                { bgcolor: "rgba(138,90,43,0.08)", color: "#6E4A2F" },
              ];
              const palette = i % 3;
              const image = productImages[i];
              return (
                <Grid key={item.name} size={{ xs: 12, sm: 6, md: 4 }}>
                  <TiltCard>
                  <Card
                    sx={{
                      height: "100%",
                      borderRadius: "20px",
                      border: "1px solid rgba(30,91,67,0.08)",
                      background: gradients[palette],
                      transition: "box-shadow 0.35s ease",
                      "&:hover": { boxShadow: "0 28px 56px rgba(30,91,67,0.20)" },
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      className="gaia-tilt-pop gaia-product-thumb"
                      role="img"
                      aria-label={item.name}
                      sx={{ position: "relative", aspectRatio: "4 / 3", width: "100%", overflow: "hidden", borderBottom: "1px solid rgba(200,169,110,0.45)" }}
                    >
                      <ProductEmblem index={i} name={item.name} />
                      {image && (
                        <Image
                          src={image}
                          alt={`${item.name} — ${item.tag}`}
                          fill
                          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                          style={{ objectFit: "contain", objectPosition: "center", padding: "12px 0", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.45))" }}
                        />
                      )}
                      <Box sx={{ position: "absolute", right: 12, bottom: 12, width: 44, height: 44, borderRadius: "50%", bgcolor: "rgba(255,253,248,0.94)", border: "1px solid rgba(200,169,110,0.8)", boxShadow: "0 8px 20px rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                        <Image src="/assets/gaia-nexus-logo.png" alt="" width={38} height={38} style={{ objectFit: "contain" }} />
                      </Box>
                    </Box>
                    <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                      <Chip
                        label={item.tag}
                        size="small"
                        sx={{
                          mb: 2,
                          ...tagColors[palette],
                          fontWeight: 600,
                          fontSize: "0.7rem",
                          borderRadius: "6px",
                          height: 24,
                        }}
                      />
                      <Typography variant="h5" component="h3" fontWeight={700} sx={{ mb: 2, letterSpacing: "-0.01em" }}>
                        {item.name}
                      </Typography>
                      <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}>
                        {item.body}
                      </Typography>
                    </CardContent>
                  </Card>
                  </TiltCard>
                </Grid>
              );
            })}
          </Grid>

          {/* Collaboration badge */}
          <Box sx={{ mt: 6, textAlign: "center" }}>
            <Chip
              icon={<AutoAwesome sx={{ fontSize: 16 }} />}
              label={t.footer.collaboration}
              sx={{
                bgcolor: "rgba(30,91,67,0.06)",
                color: "primary.main",
                border: "1px solid rgba(30,91,67,0.12)",
                fontWeight: 600,
                px: 1,
                py: 0.5,
                height: "auto",
                "& .MuiChip-label": { py: 0.75 },
              }}
            />
          </Box>
        </Container>
      </Box>

      {/* ── MARKETING PARTNERS ── */}
      <Box component="section" aria-label="Marketing and distribution partners" id="partners" sx={{ py: { xs: 9, md: 14 }, bgcolor: "white", scrollMarginTop: 80 }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: { xs: 6, md: 8 } }}>
            <SectionEyebrow>{t.partners.eyebrow}</SectionEyebrow>
            <Typography variant="h2" sx={{ mt: 1.5, mb: 2 }}>
              {t.partners.title}
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}>
              {t.partners.subtitle}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {(() => {
              const partnerIcons = [<Biotech key="ba" />, <Agriculture key="rd" />, <Spa key="ad" />, <EmojiNature key="fc" />];
              const avatarColors = [
                { bgcolor: "rgba(30,91,67,0.10)", color: "primary.main" },
                { bgcolor: "rgba(139,94,60,0.10)", color: "secondary.main" },
                { bgcolor: "rgba(138,90,43,0.10)", color: "#8A5A2B" },
                { bgcolor: "rgba(200,169,110,0.18)", color: "primary.dark" },
              ];
              return t.partners.items.map((partner, i) => (
                <Grid key={partner.name} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3.5,
                      height: "100%",
                      textAlign: "center",
                      borderRadius: "20px",
                      border: "1px solid rgba(30,91,67,0.08)",
                    }}
                  >
                    <Avatar sx={{ width: 56, height: 56, mx: "auto", mb: 2, ...avatarColors[i % avatarColors.length] }}>
                      {partnerIcons[i % partnerIcons.length]}
                    </Avatar>
                    <Typography fontWeight={700} sx={{ mb: 0.5 }}>
                      {partner.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {partner.role}
                    </Typography>
                  </Paper>
                </Grid>
              ));
            })()}
          </Grid>

          <Box sx={{ textAlign: "center", mt: 5 }}>
            <Button
              href="/#contact"
              variant="contained"
              size="large"
              sx={{ fontWeight: 700, px: 4, color: "white !important" }}
            >
              {t.partners.cta}
            </Button>
          </Box>
        </Container>
      </Box>

      {/* ── CONTACT ── */}
      <Box component="section" aria-label="Contact GaiaNexus" id="contact" sx={{ py: { xs: 9, md: 14 }, bgcolor: "#F3EAD8" }}>
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
            {/* Intro */}
            <Grid size={{ xs: 12, md: 5 }}>
              <SectionEyebrow>{t.contact.eyebrow}</SectionEyebrow>
              <Typography variant="h2" sx={{ mt: 1.5, mb: 2.5, maxWidth: 440 }}>
                {t.contact.title}
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}>
                {t.contact.body}
              </Typography>
            </Grid>

            {/* Contact details */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4.5 },
                  borderRadius: "24px",
                  border: "1px solid rgba(30,91,67,0.08)",
                  bgcolor: "white",
                  boxShadow: "0 20px 60px rgba(30,91,67,0.08)",
                }}
              >
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: "12px",
                          bgcolor: "rgba(30,91,67,0.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <MailOutline sx={{ color: "primary.main", fontSize: 20 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>
                          {t.contact.info.email_label}
                        </Typography>
                        <Typography
                          component="a"
                          href={`mailto:${t.contact.info.email}`}
                          fontWeight={600}
                          color="primary.main"
                          sx={{ textDecoration: "none" }}
                        >
                          {t.contact.info.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: "12px",
                          bgcolor: "rgba(30,91,67,0.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Language sx={{ color: "primary.main", fontSize: 20 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>
                          {t.contact.info.website_label}
                        </Typography>
                        <Typography
                          component="a"
                          href={`https://${t.contact.info.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          fontWeight={600}
                          sx={{ textDecoration: "none", color: "text.primary" }}
                        >
                          {t.contact.info.website}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                  {t.contact.info.phones.map((phone) => (
                    <Grid key={phone} size={{ xs: 12, sm: 6 }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 44,
                            height: 44,
                            borderRadius: "12px",
                            bgcolor: "rgba(30,91,67,0.08)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <PhoneInTalk sx={{ color: "primary.main", fontSize: 20 }} />
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>
                            {t.contact.info.phone_label}
                          </Typography>
                          <Typography
                            component="a"
                            href={`tel:${phone.replace(/\s+/g, "")}`}
                            fontWeight={600}
                            sx={{ textDecoration: "none", color: "text.primary" }}
                          >
                            {phone}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                  ))}
                </Grid>

                <Box
                  sx={{
                    mt: 3,
                    p: 3,
                    borderRadius: "16px",
                    bgcolor: "rgba(30,91,67,0.06)",
                    border: "1px solid rgba(30,91,67,0.10)",
                  }}
                >
                  <Typography variant="caption" color="text.secondary" display="block" fontWeight={700} mb={0.5}>
                    {t.contact.info.collab_label}
                  </Typography>
                  <Typography fontWeight={700} color="primary.main">{t.contact.info.collab}</Typography>
                </Box>

                <Button
                  href="/assets/gaianexus-brochure.pdf"
                  download
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={<Download />}
                  sx={{ mt: 3, fontWeight: 700, py: 1.4, color: "white !important" }}
                >
                  {t.hero.cta_primary}
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── CTA BANNER ── */}
      <Box sx={{ position: "relative", overflow: "hidden", py: { xs: 8, md: 11 } }}>
        <Image
          src="/assets/bg2.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <Box sx={{
          position: "absolute", inset: 0,
          background: "linear-gradient(105deg, rgba(8,28,20,0.92) 0%, rgba(13,42,30,0.80) 55%, rgba(83,55,36,0.62) 100%)",
          pointerEvents: "none",
        }} />
        <Container maxWidth="md" sx={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <Typography
            variant="h2"
            sx={{ color: "white", fontWeight: 800, fontSize: { xs: "1.9rem", md: "2.6rem" }, mb: 2, letterSpacing: "-0.01em" }}
          >
            {t.contact.title}
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.78)", fontSize: "1.05rem", mb: 4, maxWidth: 560, mx: "auto", lineHeight: 1.7 }}>
            {t.contact.body}
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
            <Button
              href="/assets/gaianexus-brochure.pdf"
              download
              variant="contained"
              size="large"
              startIcon={<Download />}
              sx={{
                color: "white !important", fontWeight: 700, px: 4,
              }}
            >
              {t.contact.brochureLabel}
            </Button>
            <Button
              href="tel:+917708240744"
              variant="outlined"
              size="large"
              startIcon={<PhoneInTalk />}
              sx={{
                color: "white !important", borderColor: "rgba(255,255,255,0.4)", fontWeight: 700, px: 4,
                "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.08)" },
              }}
            >
              {t.contact.info.phone_label}
            </Button>
          </Stack>
        </Container>
      </Box>

      </Box>
      <Footer locale={locale} setLocale={setLocale} t={t} />
    </Box>
  );
}
