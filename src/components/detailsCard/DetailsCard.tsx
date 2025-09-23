import React from "react";
import { Grid, Typography, Paper } from "@mui/material";
import detailsCardStyles from "./detailsCardStyles";
import storeImage from "../../../public/icon/icon-store.png";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import WarningIcon from "@mui/icons-material/Warning";
import PhoneIcon from "@mui/icons-material/Phone";
import WorkspacesIcon from "@mui/icons-material/Workspaces";
import type { randomLocation } from "../../ts/types/randomLocation";

interface DetailsCardProps {
  detailsCardRef: React.RefObject<HTMLDivElement | null>;
  selectedLocation: randomLocation;
  isMd?: boolean;
}

const DetailsCard: React.FC<DetailsCardProps> = ({
  detailsCardRef,
  selectedLocation,
  isMd = false,
}) => {
  const classes = detailsCardStyles();

  return (
    <Paper sx={classes.card} ref={detailsCardRef}>
      <Grid sx={classes.cardHeader}>
        <Grid sx={classes.cardHeaderRight}>
          <img
            className="storeImage"
            src={storeImage}
            alt={selectedLocation.name}
          />
          <Typography sx={classes.selectedLocationName} variant="h3">
            {selectedLocation.name}
          </Typography>
        </Grid>
        <Grid sx={classes.wrapperButton}>
          <ButtonGroup
            sx={classes.buttonGroup}
            size={isMd ? "medium" : "small"}
          >
            <Button sx={classes.warningButton}>
              <WarningIcon color="action" fontSize="small" />
            </Button>
            <Button sx={classes.phoneButton}>
              <PhoneIcon color="action" fontSize="small" />
            </Button>
            <Button sx={classes.workSpaceButton}>
              <WorkspacesIcon color="action" fontSize="small" />
            </Button>
          </ButtonGroup>
        </Grid>
      </Grid>
      <Grid>
        <Grid sx={classes.headerCardMain}>
          <Typography sx={classes.title}>لیست محصولات</Typography>
          <Button sx={classes.storeProductButton} variant="contained">
            همه محصولات فروشگاه
          </Button>
        </Grid>
        <Typography sx={classes.productDescription}>محصولی یافت نشد</Typography>
      </Grid>
    </Paper>
  );
};

export default DetailsCard;
