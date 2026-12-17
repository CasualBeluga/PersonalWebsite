import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function ContainedButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="contained" href="https://youtube.com/shorts/qChhBYZcj7g?feature=share" color="success">
        How to have Awesome Kicking Form!
      </Button>
      <Button variant="contained" href="https://medium.com/@edwardwelch_19462/so-what-are-folds-65c251c15f8a?sharedUserId=edwardwelch_19462" color="primary">
      My Blog
      </Button>
      <Button variant="contained" href="https://on.soundcloud.com/LbAAQp1hDwGsnhCniq" color="primary">
      Podcast Appearance
      </Button>
      <Button variant="contained" href="https://www.linkedin.com/in/edward--welch" color="success">
      Check out my LinkedIn!
      </Button>
    </Stack>
  );
}