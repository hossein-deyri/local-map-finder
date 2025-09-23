import { MapContainer, Marker, Popup, TileLayer, Circle } from "react-leaflet";
import useGeoMap from "./useGeoMap";
import geoMapStyles from "./geoMapStyles";
import DetailsCard from "../detailsCard/DetailsCard";
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Grid,
  Typography,
} from "@mui/material";

const GeoMap: React.FC = () => {
  const {
    selectedLocation,
    RandomPointIcon,
    radiusInMeters,
    defaultPosition,
    detailsCardRef,
    locationType,
    randomPoints,
    position,
    mapBounds,
    loading,
    center,
    error,
    isMd,
    setSelectedLocation,
    MapController,
  } = useGeoMap();
  const classes = geoMapStyles();

  return (
    <Container component="main" sx={classes.main}>
      <Box sx={classes.container}>
        {loading && (
          <Grid sx={classes.loading}>
            <Typography sx={classes.loadingTitle}>
              در حال دریافت موقعیت ...
            </Typography>
            <CircularProgress color="primary" size={30} />
          </Grid>
        )}
        {error && (
          <Alert sx={classes.error} severity="error">
            {error}
          </Alert>
        )}
        {selectedLocation && (
          <DetailsCard
            detailsCardRef={detailsCardRef}
            isMd={isMd}
            selectedLocation={selectedLocation}
          />
        )}
        <MapContainer
          center={center}
          zoom={position ? (locationType === "gps" ? 14 : 12) : 10}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%" }}
        >
          <MapController center={center} bounds={mapBounds || undefined} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {position && (
            <Circle
              center={position}
              radius={radiusInMeters}
              pathOptions={{
                color: "blue",
                fillColor: "blue",
                fillOpacity: 0.1,
                weight: 2,
              }}
            />
          )}
          {randomPoints.map((point) => (
            <Marker
              key={point.id}
              position={point.position}
              icon={RandomPointIcon}
              eventHandlers={{
                click: () => {
                  setSelectedLocation(point);
                },
              }}
            />
          ))}
          {position && (
            <Marker position={position}>
              <Popup>
                {locationType === "gps" ? "موقعیت شما" : "موقعیت تقریبی شما"}
              </Popup>
            </Marker>
          )}
          {!position && (
            <Marker position={defaultPosition}>
              <Popup>موقعیت پیش‌فرض (تهران)</Popup>
            </Marker>
          )}
        </MapContainer>
      </Box>
    </Container>
  );
};

export default GeoMap;
